---
name: FPGA RAM Mapper
type: Personal
startYear: 2026
endYear: 2026
description: A C++ CAD tool that maps the memories a circuit asks for onto the physical RAMs available in an FPGA.
tech: [Cpp, CMake, FPGA]
related: [image-convolution-engine]
---

## Overview

Hardware designers describe memories in whatever shape their circuit needs, but an **FPGA** (Field-Programmable Gate Array) only contains a few fixed kinds of RAM. A CAD (Computer-Aided Design) tool has to decide which of them will implement each memory. This is a C++ tool for that step, built as a school project to explore how FPGA CAD tools work.

The tool takes the **logical RAMs** a circuit asks for and maps each one to the **physical RAMs** on the chip, aiming to use as little FPGA area as possible.

### Logical RAMs

A logical RAM is described by its depth (the number of words), its width (the bits in each word) and its ports:

:::terms

- **ROM**: Read-only.
- **Single-port**: One port, shared by reads and writes.
- **Simple dual-port**: One port for reads and another for writes.
- **True dual-port**: Two independent ports, each able to read or write.

:::

### Physical RAMs

The chip provides two kinds of physical RAM: **block RAM** and **LUTRAM**. Each has a fixed capacity and a set of supported widths, and the width chosen determines the depth. For example, a block RAM that stores 2,048 words of 8 bits could instead store 1,024 words of 16 bits. LUTRAM is much smaller and suits small, shallow memories. Block RAM supports every port type, while LUTRAM supports all but true dual-port.

### Mapping

When a logical RAM doesn't fit in one physical RAM, several are combined: side by side for more width, or stacked for more depth. Stacking needs extra logic to select between them, which counts towards the area.

The tool compares the options for each logical RAM and picks the one that adds the least area while wasting little capacity. It also tracks what the circuit has already used, since a RAM that would otherwise sit idle on the chip costs nothing extra.

### Supported Architectures

The physical RAMs aren't fixed in the tool. An architecture can combine LUTRAM with any number of block RAM types, each defined by its capacity, maximum width and how often it appears on the chip. One might pair LUTRAM with a small and a large block RAM, while another has only a single block RAM type.
