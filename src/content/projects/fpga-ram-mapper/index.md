---
name: FPGA RAM Mapper
type: Personal
startYear: 2026
endYear: 2026
description: A C++ CAD tool that maps the memories a circuit asks for onto the physical RAMs available in an FPGA.
tech: [Cpp]
related: [image-convolution-engine]
---

## Overview

Hardware designers describe memories in whatever shape their circuit needs, but an **FPGA** (Field-Programmable Gate Array) only contains a few fixed kinds of RAM. Somewhere between the two, a CAD (Computer-Aided Design) tool has to decide which physical RAMs will implement each memory. This is a small C++ tool for that step, built as a short school project to learn how FPGA CAD tools work.

For each circuit, the mapper reads the memories it needs and the amount of logic it uses, then writes out a mapping for every memory. Its aim is to fit each circuit on the smallest chip possible. The design comes down to four concepts:

:::terms

- **Logical RAM**: A memory the circuit asks for, described by its depth, its width and how it is read and written.
- **Physical RAM**: A type of memory the chip provides, with a fixed capacity and a limited set of shapes.
- **Circuit**: The running record of which resources are in use and which are still free.
- **Mapper**: Decides which physical RAMs will implement each logical RAM.

:::

### Logical and Physical RAMs

A logical RAM can be any size. Its access mode also matters: some memories are only read, some share one port for reads and writes, and some need two independent ports.

The chip offers two kinds of physical RAM to build it from. **Block RAMs** are dedicated memories, and each can trade depth for width, storing many narrow words or fewer wide ones. **LUTRAM** is made by converting the chip's general-purpose logic blocks, whose lookup tables (LUTs) can also hold data. It suits small memories, but every block it takes is one the circuit can't use for logic, and it can't provide two fully independent ports.

The available RAM types are configuration rather than part of the algorithm. The tool has a commercial-style FPGA architecture built in as a preset, and other combinations can be described when it is run.

### Tiling

A logical RAM rarely fits a single physical RAM, so several are often tiled together. Placing them side by side needs no extra logic, while stacking them for depth needs a decoder to select the right RAM on a write and multiplexers to select the right output on a read. That logic takes up space too, so it counts towards the cost of each layout.

### Choosing a Mapping

The mapper compares the ways each logical RAM could be built and picks the one that adds the least to the circuit. The comparison also accounts for wasted capacity, so a small memory is discouraged from occupying a large, mostly empty RAM.

### Tracking Circuit Resources

Physical RAMs are spread across an FPGA in fixed ratios to its logic blocks, so a chip large enough for a circuit's logic already comes with a certain number of RAMs. Using one of those adds nothing to the size of the chip. Once they run out, another RAM means a larger chip, along with all the logic blocks that come with it. The same mapping can therefore be free at one point and expensive at another, so the mapper weighs each choice against what the circuit has free at that moment.

The logic blocks added this way are only there to satisfy the ratio and have no work of their own. The mapper keeps track of them and offers them to later memories as LUTRAM, putting space that would otherwise be wasted to use.
