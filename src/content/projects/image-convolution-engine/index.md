---
name: Image Convolution Engine
type: Personal
startYear: 2026
endYear: 2026
description: A pipelined SystemVerilog circuit that applies filters to a stream of image pixels on an FPGA.
tech: [SystemVerilog, FPGA, Quartus]
related: [fpga-ram-mapper]
---

## Overview

Blurring, sharpening and finding the edges in an image can all be done with the same operation: a **convolution**. A small grid of numbers, called a filter, slides across the image, and each output pixel is a weighted sum of the pixels underneath it. The same arithmetic repeats for every pixel, which suits an **FPGA** (Field-Programmable Gate Array), where a circuit can be built for exactly that calculation. This is one such circuit, written in SystemVerilog as a school project to explore how FPGAs implement convolution.

The engine takes in a stream of pixels, one at a time and row by row, and streams the filtered image out in the same order.

```mermaid From a stream of pixels to a filtered image
flowchart LR
  Pixels[Pixel Stream] --> Window[Image Window]
  Window --> Convolution[Convolution]
  Filter[Filter] --> Convolution
  Convolution --> Output[Filtered Pixels]
```

### Images and Filters

The engine works with a fixed format:

:::terms

- **Image**: Grayscale, with 8-bit pixels. The width is fixed, but the height can be anything.
- **Padding**: A border added to the image beforehand, so the filtered image keeps its original size.
- **Filter**: A 3×3 grid of whole numbers, positive or negative, loaded once before the image.
- **Symmetry**: The left and right columns of the filter must match.

:::

### Image Window

Each output pixel depends on a 3×3 window of the image, which spans three rows. Only the two previous rows need to be stored, since the third is the one streaming in. They are kept in a single **block RAM**, the FPGA's dedicated memory, with both pixels of a column stored together. Each new pixel then takes one read and one write to move the window forward.

### Convolution

The window is multiplied by the filter and summed into one output pixel, which is then limited to the 8-bit range. Because the filter is symmetric, pixels that share a coefficient are added together first, which takes six multiplications instead of nine.

The multiplications run on **DSP** (Digital Signal Processing) blocks, the FPGA's dedicated arithmetic hardware. The additions are done outside them, which uses a little more logic but lets the circuit run at a higher clock speed. In timing analysis, a single engine reached about 990 MHz.

### Streaming

The work is split into short **pipeline** stages that each handle a different pixel at the same time, so the engine can accept a new pixel on every clock cycle. A **valid/ready handshake** on both ends lets it handle gaps in the input, and pause without losing pixels when the receiver isn't ready.

Each engine is small and independent, so many can run in parallel on the same FPGA, processing several images or applying several filters to one.
