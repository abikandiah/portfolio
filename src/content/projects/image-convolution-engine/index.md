---
name: Image Convolution Engine
type: Personal
startYear: 2026
endYear: 2026
description: A pipelined SystemVerilog circuit that applies filters to a stream of image pixels on an FPGA.
tech: [SystemVerilog]
related: [fpga-ram-mapper]
---

## Overview

Blurring, sharpening and finding the edges in an image can all be done with the same operation: a **convolution**. A small grid of numbers, called a filter, slides across the image, and each output pixel is a weighted sum of the pixels underneath it. The arithmetic is simple but repeats for every pixel, which suits an **FPGA** (Field-Programmable Gate Array), where a circuit can be built for exactly that calculation. This project is one such circuit, written in SystemVerilog as a short school project to learn how FPGAs implement convolution.

The engine applies symmetric 3×3 filters to a grayscale image. Pixels are streamed in one at a time, row by row, and the filtered pixels are streamed out in the same order. The design is split into three parts:

:::terms

- **Filter Window**: Holds the nine filter coefficients, arranged as a 3×3 grid.
- **Image Window**: Turns the stream of pixels into a 3×3 window that slides across the image.
- **Convolution Core**: Multiplies the two windows together and sums the results into one output pixel.

:::

```mermaid From a stream of pixels to a filtered image
flowchart LR
  Coefficients[Filter Coefficients] --> Filter[Filter Window]
  Pixels[Pixel Stream] --> Image[Image Window]
  Filter --> Core[Convolution Core]
  Image --> Core
  Core --> Output[Filtered Pixels]
```

## The Pipeline

The filter window is the simplest of the three. Its coefficients are loaded once and stay the same for the whole image. The other two parts do their work in a **pipeline**: the work is divided into short steps, and each step hands its result to the next on every clock cycle.

### Building the Image Window

Pixels arrive one at a time, but each output pixel depends on a 3×3 neighbourhood that spans three rows. Storing the whole image would work, but only the two previous rows are needed. The third row is the one being streamed in, so its pixels can be used as they arrive.

The two stored rows are kept in a **line buffer**, built from one of the FPGA's block RAMs (dedicated on-chip memories). Instead of giving each row its own memory, the two pixels in the same column are stored together as a single entry. The window only moves one column at a time, so each new pixel needs just one read and one write.

The stored pair and the new pixel form the right-hand column of the window, while the older columns shift left. The entry is then written back with its oldest pixel replaced by the new one, ready for the next row. When the window wraps around to a new row, it briefly holds pixels from both edges of the image, so those positions are marked as invalid and produce no output. The engine expects images to be padded with a border beforehand, so the filtered image keeps the size of the original.

### Computing a Pixel

Once a window is ready, the convolution core turns it into an output pixel:

:::steps

1. **Pre-add**: Add together the pixels that share a filter coefficient.
2. **Multiply**: Multiply the pixels by their coefficients.
3. **Sum**: Add the products together, a pair at a time, until one value remains.
4. **Clamp**: Limit the result to the range of a valid pixel.

:::

The first step is why the engine is designed for **symmetric filters**. Their left and right columns match, so the pixels on either side can be added first and multiplied once. This reduces the nine multiplications of a 3×3 filter to six.

The multiplications run on the FPGA's **DSP** (Digital Signal Processing) blocks, which are dedicated arithmetic hardware. These blocks can also do the additions, but doing both in one step takes longer, which slows the clock. Leaving them to only multiply, and giving the additions their own steps outside, uses a little more logic but lets the whole circuit run faster.

### Streaming and Flow Control

A pixel takes several clock cycles to pass through the pipeline, but the next one doesn't have to wait for it. Every step works on a different pixel at the same time, so a new pixel can enter on each cycle.

The engine also can't assume that its neighbours keep the same pace. It uses a **valid/ready handshake** on both sides: the sender marks when a pixel is valid, and the receiver signals when it is ready to take one. A valid marker travels through the pipeline alongside each pixel, so gaps in the input don't turn into false outputs. If the receiver stops accepting pixels, the pipeline holds its place and the engine stops taking new ones, so nothing is lost.

### Running Engines in Parallel

Each engine is small and independent, with its own line buffer and arithmetic. It can therefore be instantiated many times on the same FPGA, with the copies running in parallel to process several images, or to apply several filters to the same one.
