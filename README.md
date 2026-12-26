# The Good NEWS Project

**A Mathematical and Computational Exploration of NEWS Transformations Derived from Homogeneous Linear Diophantine Equations**

## 1. Introduction

The **Good NEWS Project** is a mathematical and computational project exploring diffusion and related transformations derived from Homogeneous Linear Diophantine Equations (HLDEs) in \(n\) unknowns.

The project investigates the construction and application of four fundamental NEWS Functions: **North, East, West and South**. These functions have both matrix and recurrence realisations, providing alternative mathematical representations of the underlying transformations.

This website focuses on the **recurrence-based realisation** of NEWS Functions. It provides interactive demonstrations of their application to solving HLDEs, transforming plaintext and generating iterated functions and their orbits.

The project also explores the mathematical properties that make NEWS Transformations applicable under different modular configurations.

## 2. Mathematical Background

### 2.1 Homogeneous Linear Diophantine Equations

A Homogeneous Linear Diophantine Equation is a linear equation in integer unknowns whose right-hand side is zero.

In general, an HLDE in \(n\) unknowns can be expressed as:

\[
a_1x_1+a_2x_2+\cdots+a_nx_n=0,
\]

where the coefficients and unknowns are integers.

The Good NEWS Project investigates structured solutions and transformations arising from such equations.

### 2.2 NEWS Functions

The NEWS framework consists of four fundamental functions:

- **North Function**
- **East Function**
- **West Function**
- **South Function**

Each function has a corresponding recurrence formulation and a matrix representation.

The recurrence formulation provides a compact computational approach, while the matrix formulation provides an alternative representation for mathematical analysis and computation.

### 2.3 NEWS Functions and Their Inverses

Each NEWS function has its own dedicated inverse function, applicable to both even- and odd-dimensional cases:

- **"InverseNorth" — inverse of North.**
- **"InverseEast" — inverse of East.**
- **"InverseWest" — inverse of West.**
- **"InverseSouth" — inverse of South.**

For even dimensions, these dedicated inverse functions have equivalences with other NEWS functions:

- **"InverseNorth" is equivalent to South.**
- **"InverseEast" is equivalent to West.**
- **"InverseWest" is equivalent to East.**
- **"InverseSouth" is equivalent to North.**

These equivalences are specific to even dimensions. They do not mean that the NEWS functions are defined as one another's inverses. Each function retains its own dedicated inverse, including in odd dimensions.

## 3. Project Objectives

The project aims to:

1. Demonstrate the relationship between Homogeneous Linear Diophantine Equations and NEWS Functions.
2. Present recurrence-based constructions of NEWS Functions.
3. Demonstrate the use of NEWS Functions in solving HLDEs.
4. Explore reversible diffusion using modular arithmetic.
5. Investigate the iteration of NEWS Functions and their resulting orbits.
6. Provide an interactive environment for exploring coefficients, recurrence behaviour and modular configurations.
7. Establish a computational foundation for further research and applications of NEWS Transformations.

## 4. Website Features

The website is organised into dedicated sections for the different applications of NEWS Functions.

### 4.1 NEWS Solutions to HLDEs

This section demonstrates how NEWS Functions can be used in constructing solutions to Homogeneous Linear Diophantine Equations.

Visitors can:

- Enter their own equation coefficients.
- Generate the corresponding HLDE.
- Obtain the corresponding NEWS Function definition.
- View the recurrence steps involved in constructing the solution.
- Verify the resulting solution.

The section provides a practical demonstration of the relationship between HLDEs and the recurrence formulation of NEWS Functions.

The available solution constructions include:

- North Solution
- East Solution
- West Solution
- South Solution

### 4.2 NEWS Diffusion

The diffusion section demonstrates the application of NEWS Transformations to plaintext.

Visitors can enter plaintext consisting of:

- English alphabetic characters.
- Numerical digits.
- A combination of English letters and digits.

The current implementation uses two modular configurations:

| Character system | Modulus |
|---|---:|
| English alphabet | 26 |
| Decimal digits | 10 |

The diffusion process supports the four NEWS directions:

- North Diffusion
- East Diffusion
- West Diffusion
- South Diffusion

The process operates on the **entire input**, rather than dividing the plaintext into separate blocks.

The underlying mathematical properties of NEWS Transformations provide the foundation for reversible modular operations.

### 4.3 NEWS Iterated Functions

This section explores repeated applications of NEWS Functions under user-defined modular configurations.

Each NEWS Function has its own dedicated page:

- North Iterated Function
- East Iterated Function
- West Iterated Function
- South Iterated Function

Visitors can:

1. Enter their own coefficients.
2. Specify a positive modulus.
3. Set the number of iterations.
4. Generate the resulting iterates or orbits.

The iteration pages provide three specific operations:

**GetOrbitAt**

Displays the orbit at user specified index using the selected NEWS Function.

**GetOrbitsInRange**

Displays orbits within a range specified by the visitor.

**PrintAllOrbits**

Displays all orbits of the specified coefficient input. Due to potential large orbits count, use small dimensions (especially even dimensions) in the range 2 to 10. Dimension here is the number of coefficients specified by user.

These features allow users to investigate the iterative behaviour of NEWS Functions under different coefficient and modular configurations.

## 5. Mathematical Properties and Modular Configurations

An important mathematical property of the NEWS framework is the determinant of its underlying matrices.

The NEWS matrices have determinants of \(+1\) or \(-1\).

Consequently, their determinants are relatively prime to every positive modulus. This provides the mathematical basis for invertibility under modular arithmetic for any positive modulus.

This property is particularly relevant to the study of reversible modular transformations and the exploration of different modular configurations.

Although the website implements the recurrence formulation, the corresponding matrix formulation provides an alternative mathematical representation of the transformations.

## 6. Implementation

The website is developed using:

- HTML
- CSS
- JavaScript
- CDN-hosted resources

The current implementation uses recurrence-based computations to demonstrate the NEWS Functions and their applications.

The matrix-based implementation is maintained separately in the NEWS Matrix Calculator repository.

## 7. Installation and Usage

The project is hosted on GitHub and can be accessed by cloning the repository.

### 7.1 Clone the Repository


**GitHub:** https://github.com/generalWassah/TheGoodNEWSProject_web

### 7.2 Enter the Project Directory

cd TheGoodNEWSProject_web

### 7.3 Run the Website

Open the project directory and launch `index.html` in a web browser.

Some resources are loaded through CDNs, so an internet connection may be required for those resources to load correctly.

No separate build process is required for the basic local usage described above.

## 8. Related NEWS Projects

The Good NEWS Project forms part of a wider ecosystem of research and computational implementations based on NEWS Transformations.

### 8.1 NEWS Matrix Calculator

**GitHub:** https://github.com/generalWassah/news-matrix-calculator

The NEWS Matrix Calculator provides the matrix-based formulation and computational exploration of NEWS Transformations.

It complements this website, which focuses on the recurrence-based implementation.

### 8.2 NEWS Diffusion System

**GitHub:** https://github.com/generalWassah/news-diffusion-system

**NPM:** https://www.npmjs.com/package/news-diffusion-system

The NEWS Diffusion System is a reusable JavaScript implementation of NEWS-based transformations.

Its features include:

- Ordinary NEWS diffusion.
- NEWS diffusion modes.
- Multi-modular diffusion.
- XOR-based diffusion counterparts.
- Multi-group XOR operations.

An advanced feature of this system is **multi-modular diffusion**, which extends the application of NEWS Transformations through different modular configurations and component granularities.

To install the package through NPM:

npm install news-diffusion-system

### 8.3 NEWS Cipher

**GitHub:** https://github.com/generalWassah/news-cipher-alphabets

The NEWS Cipher is a cryptographic application of NEWS Transformations. It explores the application of the mathematical and computational principles of the NEWS framework in the development of an enhanced Vigenère-based cipher.

These related projects demonstrate different mathematical and computational applications of the same underlying NEWS Transformations.

## 9. Project Status

The Good NEWS Project website currently provides working implementations of its principal features:

- NEWS solutions to HLDEs.
- NEWS diffusion.
- NEWS diffusion inverse
- NEWS iterated functions and orbit generation.
- User-defined coefficients and modular configurations.

The project is an independent mathematical and computational research initiative.

## 10. Creator

**Created by Abdullahi Isah**

GitHub: https://github.com/generalWassah

Email: isahabdullahi50@gmail.com

**The Good NEWS Project**

*Exploring the mathematical foundations, recurrence constructions and computational applications of NEWS Transformations.*
