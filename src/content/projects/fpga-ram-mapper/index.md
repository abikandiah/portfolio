---
name: FPGA RAM Mapper
type: Personal
startYear: 2026
endYear: 2026
description: A C++ CAD tool that maps the memories a circuit asks for onto the physical RAMs available in an FPGA.
tech: [Cpp]
role: Solo
related: [image-convolution-engine]
draft: true
---

## Overview

Hardware designers describe memories in whatever shape their circuit needs, but an **FPGA** (Field-Programmable Gate Array) only contains a few fixed kinds of RAM. Somewhere between the two, a CAD (Computer-Aided Design) tool has to decide which physical RAMs will implement each memory. This project is a tool for that step, written in C++ to learn how the mapping works.

For each circuit, the mapper reads the memories it needs and the amount of logic it uses, then writes out a mapping for every memory. Its aim is to use as little of the chip as possible. The design comes down to four concepts:

:::terms

- **Logical RAM**: A memory the circuit asks for, described by its depth, its width and how it is read and written.
- **Physical RAM**: A type of memory the chip provides, with a fixed capacity and a limited set of shapes.
- **Circuit**: The running record of which resources are in use and which are still free.
- **Mapper**: Generates the possible mappings for each logical RAM and picks the cheapest one for the circuit.

:::

### Logical and Physical RAMs

A logical RAM can be any size. Its access mode also matters: some memories are only read, some share one port for reads and writes, and some need two independent ports.

The chip offers two kinds of physical RAM to build it from. **Block RAMs** are dedicated memories, and each can trade depth for width, storing many narrow words or fewer wide ones. **LUTRAM** is made by converting the chip's general-purpose logic blocks, whose lookup tables (LUTs) can also hold data. It suits small memories, but every block it takes is one the circuit can't use for logic, and it can't provide two fully independent ports.

The available RAM types are configuration rather than part of the algorithm. The tool has a commercial-style FPGA architecture built in as a preset, and other combinations can be described when it is run.

### Tiling

A logical RAM rarely fits a single physical RAM, so several are often tiled together. Placing them side by side adds width at no extra cost, while stacking them for depth needs a decoder to select the right RAM on a write and multiplexers to select the right output on a read. That logic takes up space too, so the mapper tries the available shapes and counts it as part of each layout's price.

### Choosing a Mapping

The mapper works through one circuit at a time, making a single greedy pass over its memories:

:::steps

1. **Generate**: For each logical RAM, find the cheapest tiling for every type of physical RAM that supports its access mode.
2. **Sort**: Order the logical RAMs from most to least expensive, based on their cheapest option.
3. **Price**: Take the next logical RAM and price its options again, this time against what the circuit has free.
4. **Commit**: Choose the lowest price, record the mapping and update the circuit's resources.

:::

Sorting first gives the large memories, which have the most to lose from a poor choice, first pick of the free resources. The price also accounts for wasted capacity, so a small memory is discouraged from occupying a large, mostly empty RAM.

### Tracking Circuit Resources

Physical RAMs are spread across an FPGA in fixed ratios to its logic blocks, so a chip large enough for a circuit's logic already comes with a certain number of RAMs. Using one of those adds nothing to the size of the chip. Once they run out, another RAM means a larger chip, along with all the logic blocks that come with it. The same mapping can therefore be free at one point and expensive at another, which is why options are priced again just before each choice.

The logic blocks added this way are only there to satisfy the ratio and have no work of their own. The mapper keeps track of them and offers them to later memories as LUTRAM, putting space that would otherwise be wasted to use.
