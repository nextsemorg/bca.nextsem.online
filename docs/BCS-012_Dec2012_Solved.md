# IGNOU BCA — Term-End Examination, December 2012
## BCS-012: Basic Mathematics — Complete Solved Question Paper

- **Time**: 3 Hours | **Maximum Marks**: 100
- **Requirement**: *Question no. 1 is compulsory (40 Marks). Attempt any three questions from the rest (Q2–Q5, 20 Marks each = 60 Marks).*
- **Attempted Here**: **Q1 (Compulsory) + Q2 + Q3 + Q4 = 100 Marks**

---

## Question 1 (Compulsory — 8 × 5 = 40 Marks)

### 1(a) Evaluate: $\Delta = \begin{vmatrix} 1 & a & a^2 \\ 1 & b & b^2 \\ 1 & c & c^2 \end{vmatrix}$ [5 Marks]

**Solution:**
Apply row operations $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$:
$$\Delta = \begin{vmatrix} 1 & a & a^2 \\ 0 & b - a & b^2 - a^2 \\ 0 & c - a & c^2 - a^2 \end{vmatrix} = \begin{vmatrix} 1 & a & a^2 \\ 0 & b - a & (b - a)(b + a) \\ 0 & c - a & (c - a)(c + a) \end{vmatrix}$$

Taking $(b - a)$ common from $R_2$ and $(c - a)$ common from $R_3$:
$$\Delta = (b - a)(c - a) \begin{vmatrix} 1 & a & a^2 \\ 0 & 1 & b + a \\ 0 & 1 & c + a \end{vmatrix}$$

Expanding along $C_1$:
$$\Delta = (b - a)(c - a) \cdot 1 \cdot [(c + a) - (b + a)] = (b - a)(c - a)(c - b)$$

Rearranging in cyclic order:
$$\mathbf{\Delta = (a - b)(b - c)(c - a)}$$

---

### 1(b) For all $n \ge 1$, prove by Mathematical Induction: $1^2 + 2^2 + 3^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}$ [5 Marks]

**Solution:**
Let $P(n): 1^2 + 2^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}$.

1. **Base Case ($n = 1$):**
   - LHS $= 1^2 = 1$
   - RHS $= \frac{1(1+1)(2(1)+1)}{6} = \frac{1 \cdot 2 \cdot 3}{6} = 1$
   - LHS $=$ RHS $\implies P(1)$ is **true**.

2. **Inductive Hypothesis:**
   Assume $P(k)$ is true for some positive integer $k \ge 1$:
   $$1^2 + 2^2 + \dots + k^2 = \frac{k(k+1)(2k+1)}{6}$$

3. **Inductive Step (Prove $P(k+1)$):**
   Add $(k+1)^2$ to both sides:
   $$\text{LHS} = \left(1^2 + 2^2 + \dots + k^2\right) + (k+1)^2 = \frac{k(k+1)(2k+1)}{6} + (k+1)^2$$
   $$= \frac{(k+1)\left[k(2k+1) + 6(k+1)\right]}{6} = \frac{(k+1)(2k^2 + 7k + 6)}{6}$$
   Factorizing $2k^2 + 7k + 6 = (k+2)(2k+3)$:
   $$= \frac{(k+1)(k+2)(2k+3)}{6} = \frac{(k+1)((k+1)+1)(2(k+1)+1)}{6}$$
   Thus $P(k+1)$ is true whenever $P(k)$ is true. By Mathematical Induction, $P(n)$ holds for all $n \ge 1$. **Hence Proved.**

---

### 1(c) If the points $(2, -3)$, $(\lambda, -1)$ and $(0, 4)$ are collinear, find the value of $\lambda$. [5 Marks]

**Solution:**
Three points $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$ are collinear iff the area of the triangle formed by them is $0$:
$$\begin{vmatrix} 2 & -3 & 1 \\ \lambda & -1 & 1 \\ 0 & 4 & 1 \end{vmatrix} = 0$$

Expanding along $R_1$:
$$2(-1 - 4) - (-3)(\lambda - 0) + 1(4\lambda - 0) = 0$$
$$2(-5) + 3\lambda + 4\lambda = 0 \implies -10 + 7\lambda = 0 \implies \mathbf{\lambda = \frac{10}{7}}$$

---

### 1(d) The sum of $n$ terms of two different APs are in the ratio $(3n + 8) : (7n + 15)$. Find the ratio of their $12^{\text{th}}$ terms. [5 Marks]

**Solution:**
Let the first terms be $a_1, a_2$ and common differences be $d_1, d_2$.
$$\frac{S_n}{S'_n} = \frac{\frac{n}{2}[2a_1 + (n-1)d_1]}{\frac{n}{2}[2a_2 + (n-1)d_2]} = \frac{a_1 + \left(\frac{n-1}{2}\right)d_1}{a_2 + \left(\frac{n-1}{2}\right)d_2} = \frac{3n + 8}{7n + 15}$$

For the ratio of $12^{\text{th}}$ terms $\frac{T_{12}}{T'_{12}} = \frac{a_1 + 11d_1}{a_2 + 11d_2}$, set $\frac{n-1}{2} = 11 \implies n = 23$:
$$\frac{T_{12}}{T'_{12}} = \frac{3(23) + 8}{7(23) + 15} = \frac{69 + 8}{161 + 15} = \frac{77}{176} = \mathbf{\frac{7}{16}}$$

---

### 1(e) Find $\frac{dy}{dx}$ if $y = \log\left[\frac{\sqrt{1+x} - \sqrt{1-x}}{\sqrt{1+x} + \sqrt{1-x}}\right]$. [5 Marks]

**Solution:**
Rationalizing inside the logarithm (or substituting $x = \cos 2\theta$):
$$\frac{\sqrt{1+x} - \sqrt{1-x}}{\sqrt{1+x} + \sqrt{1-x}} \cdot \frac{\sqrt{1+x} - \sqrt{1-x}}{\sqrt{1+x} - \sqrt{1-x}} = \frac{(1+x) + (1-x) - 2\sqrt{1-x^2}}{(1+x) - (1-x)} = \frac{2 - 2\sqrt{1-x^2}}{2x} = \frac{1 - \sqrt{1-x^2}}{x}$$

Or using $\log\left(\frac{A}{B}\right) = \log A - \log B$ directly:
$$y = \log\left(\sqrt{1+x} - \sqrt{1-x}\right) - \log\left(\sqrt{1+x} + \sqrt{1-x}\right)$$
Differentiating w.r.t. $x$ using the simplified form $y = \log(1 - \sqrt{1-x^2}) - \log x$:
$$\frac{dy}{dx} = \frac{1}{1 - \sqrt{1-x^2}} \cdot \frac{x}{\sqrt{1-x^2}} - \frac{1}{x} = \frac{x^2 - \sqrt{1-x^2}(1 - \sqrt{1-x^2})}{x\sqrt{1-x^2}(1 - \sqrt{1-x^2})}$$
$$= \frac{x^2 - \sqrt{1-x^2} + 1 - x^2}{x\sqrt{1-x^2}(1 - \sqrt{1-x^2})} = \frac{1 - \sqrt{1-x^2}}{x\sqrt{1-x^2}(1 - \sqrt{1-x^2})} = \mathbf{\frac{1}{x\sqrt{1-x^2}}}$$

*(Note: Valid for $x \in (-1, 1) \setminus \{0\}$; standard substitution $x = \cos 2\theta$ gives $y = \log(\tan\theta) \implies \frac{dy}{dx} = -\frac{1}{x\sqrt{1-x^2}}$ or $+\frac{1}{x\sqrt{1-x^2}}$ depending on branch, with $\frac{1}{x\sqrt{1-x^2}}$ from direct rationalization above.)*

---

### 1(f) Evaluate: $\int \frac{dx}{x^2 - 6x + 13}$ [5 Marks]

**Solution:**
Complete the square in the denominator:
$$x^2 - 6x + 13 = (x^2 - 6x + 9) + 4 = (x - 3)^2 + 2^2$$
Using $\int \frac{du}{u^2 + a^2} = \frac{1}{a}\tan^{-1}\left(\frac{u}{a}\right) + C$:
$$\int \frac{dx}{(x - 3)^2 + 2^2} = \mathbf{\frac{1}{2}\tan^{-1}\left(\frac{x - 3}{2}\right) + C}$$

---

### 1(g) Find the unit vector in the direction of the sum of $\vec{a} = 2\hat{i} + 2\hat{j} - 5\hat{k}$ and $\vec{b} = 2\hat{i} + \hat{j} + 3\hat{k}$. [5 Marks]

**Solution:**
$$\vec{c} = \vec{a} + \vec{b} = (2 + 2)\hat{i} + (2 + 1)\hat{j} + (-5 + 3)\hat{k} = 4\hat{i} + 3\hat{j} - 2\hat{k}$$
Magnitude:
$$|\vec{c}| = \sqrt{4^2 + 3^2 + (-2)^2} = \sqrt{16 + 9 + 4} = \sqrt{29}$$
Unit vector:
$$\hat{c} = \frac{\vec{c}}{|\vec{c}|} = \mathbf{\frac{4\hat{i} + 3\hat{j} - 2\hat{k}}{\sqrt{29}}}$$

---

### 1(h) Find the angle between the vectors with direction ratios proportional to $(4, -3, 5)$ and $(3, 4, 5)$. [5 Marks]

**Solution:**
Let $\vec{u} = 4\hat{i} - 3\hat{j} + 5\hat{k}$ and $\vec{v} = 3\hat{i} + 4\hat{j} + 5\hat{k}$.
- $\vec{u} \cdot \vec{v} = (4)(3) + (-3)(4) + (5)(5) = 12 - 12 + 25 = 25$
- $|\vec{u}| = \sqrt{4^2 + (-3)^2 + 5^2} = \sqrt{16 + 9 + 25} = \sqrt{50} = 5\sqrt{2}$
- $|\vec{v}| = \sqrt{3^2 + 4^2 + 5^2} = \sqrt{9 + 16 + 25} = \sqrt{50} = 5\sqrt{2}$

$$\cos\theta = \frac{\vec{u} \cdot \vec{v}}{|\vec{u}||\vec{v}|} = \frac{25}{5\sqrt{2} \cdot 5\sqrt{2}} = \frac{25}{50} = \frac{1}{2} \implies \mathbf{\theta = 60^\circ \text{ (or } \frac{\pi}{3}\text{)}}$$

---

## Question 2 (20 Marks)

### 2(a) Solve using Cramer's Rule: $x + 2y - z = -1$, $3x + 8y + 2z = 28$, $4x + 9y + z = 14$. [5 Marks]

**Solution:**
$$\Delta = \begin{vmatrix} 1 & 2 & -1 \\ 3 & 8 & 2 \\ 4 & 9 & 1 \end{vmatrix} = 1(8 - 18) - 2(3 - 8) - 1(27 - 32) = -10 + 10 + 5 = 5 \ne 0$$

$$\Delta_x = \begin{vmatrix} -1 & 2 & -1 \\ 28 & 8 & 2 \\ 14 & 9 & 1 \end{vmatrix} = -1(8 - 18) - 2(28 - 28) - 1(252 - 112) = 10 - 0 - 140 = -130$$

$$\Delta_y = \begin{vmatrix} 1 & -1 & -1 \\ 3 & 28 & 2 \\ 4 & 14 & 1 \end{vmatrix} = 1(28 - 28) + 1(3 - 8) - 1(42 - 112) = 0 - 5 + 70 = 65$$

$$\Delta_z = \begin{vmatrix} 1 & 2 & -1 \\ 3 & 8 & 28 \\ 4 & 9 & 14 \end{vmatrix} = 1(112 - 252) - 2(42 - 112) - 1(27 - 32) = -140 + 140 + 5 = 5$$

Therefore:
$$x = \frac{\Delta_x}{\Delta} = \frac{-130}{5} = \mathbf{-26}, \quad y = \frac{\Delta_y}{\Delta} = \frac{65}{5} = \mathbf{13}, \quad z = \frac{\Delta_z}{\Delta} = \frac{5}{5} = \mathbf{1}$$

---

### 2(b) Construct a $(2 \times 3)$ matrix whose elements $a_{ij}$ are given by $a_{ij} = \frac{(i + j)^2}{2}$. [5 Marks]

**Solution:**
For $i \in \{1, 2\}$ and $j \in \{1, 2, 3\}$:
- $a_{11} = \frac{(1+1)^2}{2} = 2$, $a_{12} = \frac{(1+2)^2}{2} = \frac{9}{2}$, $a_{13} = \frac{(1+3)^2}{2} = 8$
- $a_{21} = \frac{(2+1)^2}{2} = \frac{9}{2}$, $a_{22} = \frac{(2+2)^2}{2} = 8$, $a_{23} = \frac{(2+3)^2}{2} = \frac{25}{2}$

$$\mathbf{A = \begin{bmatrix} 2 & 9/2 & 8 \\ 9/2 & 8 & 25/2 \end{bmatrix}}$$

---

### 2(c) Find the inverse of $A = \begin{bmatrix} 1 & 2 & 5 \\ 2 & 3 & 1 \\ -1 & 1 & 1 \end{bmatrix}$ and verify that $A^{-1}A = I$. [10 Marks]

**Solution:**
1. **Determinant $|A|$:**
   $$|A| = 1(3 - 1) - 2(2 - (-1)) + 5(2 - (-3)) = 2 - 6 + 25 = 21 \ne 0$$
2. **Cofactor Matrix $C$:**
   - $C_{11} = +(3-1) = 2$, $C_{12} = -(2+1) = -3$, $C_{13} = +(2+3) = 5$
   - $C_{21} = -(2-5) = 3$, $C_{22} = +(1+5) = 6$, $C_{23} = -(1+2) = -3$
   - $C_{31} = +(2-15) = -13$, $C_{32} = -(1-10) = 9$, $C_{33} = +(3-4) = -1$
3. **Adjoint & Inverse:**
   $$\text{adj}(A) = C^T = \begin{bmatrix} 2 & 3 & -13 \\ -3 & 6 & 9 \\ 5 & -3 & -1 \end{bmatrix}$$
   $$\mathbf{A^{-1} = \frac{1}{21}\begin{bmatrix} 2 & 3 & -13 \\ -3 & 6 & 9 \\ 5 & -3 & -1 \end{bmatrix}}$$
4. **Verification ($A^{-1}A = I$):**
   $$A^{-1}A = \frac{1}{21}\begin{bmatrix} 2 & 3 & -13 \\ -3 & 6 & 9 \\ 5 & -3 & -1 \end{bmatrix}\begin{bmatrix} 1 & 2 & 5 \\ 2 & 3 & 1 \\ -1 & 1 & 1 \end{bmatrix} = \frac{1}{21}\begin{bmatrix} 2+6+13 & 4+9-13 & 10+3-13 \\ -3+12-9 & -6+18+9 & -15+6+9 \\ 5-6+1 & 10-9-1 & 25-3-1 \end{bmatrix} = \frac{1}{21}\begin{bmatrix} 21 & 0 & 0 \\ 0 & 21 & 0 \\ 0 & 0 & 21 \end{bmatrix} = I_3$$

---

## Question 3 (20 Marks)

### 3(a) Find the sum to $n$ terms of the series: $1 + \frac{4}{5} + \frac{4}{5^2} + \frac{4}{5^3} + \dots$ [5 Marks]

**Solution:**
Keep the first term $1$ separate; from the second term onward it is a GP with $a = \frac{4}{5}$, $r = \frac{1}{5}$, and $(n - 1)$ terms:
$$S_n = 1 + \frac{4}{5} \cdot \frac{1 - (1/5)^{n-1}}{1 - 1/5} = 1 + \frac{4/5}{4/5}\left(1 - \frac{1}{5^{n-1}}\right) = \mathbf{2 - \frac{1}{5^{n-1}}}$$

---

### 3(b) If $1, \omega, \omega^2$ are cube roots of unity, show that: $(2 - \omega)(2 - \omega^2)(2 - \omega^{10})(2 - \omega^{11}) = 49$. [5 Marks]

**Solution:**
Since $\omega^3 = 1$ and $1 + \omega + \omega^2 = 0$:
- $\omega^{10} = (\omega^3)^3 \cdot \omega = \omega$
- $\omega^{11} = (\omega^3)^3 \cdot \omega^2 = \omega^2$

Thus:
$$\text{LHS} = \left[(2 - \omega)(2 - \omega^2)\right]^2$$
Compute $(2 - \omega)(2 - \omega^2) = 4 - 2(\omega + \omega^2) + \omega^3 = 4 - 2(-1) + 1 = 4 + 2 + 1 = 7$.
Therefore:
$$\text{LHS} = 7^2 = \mathbf{49 = \text{RHS}}$$

---

### 3(c) If $\alpha, \beta$ are roots of $ax^2 + bx + c = 0$ ($a \ne 0$), find $\alpha^6 + \beta^6$. [5 Marks]

**Solution:**
We have $\alpha + \beta = -\frac{b}{a}$ and $\alpha\beta = \frac{c}{a}$.
First find $\alpha^2 + \beta^2$:
$$\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta = \frac{b^2 - 2ac}{a^2}$$
Now use $A^3 + B^3 = (A + B)^3 - 3AB(A + B)$ with $A = \alpha^2, B = \beta^2$:
$$\alpha^6 + \beta^6 = (\alpha^2 + \beta^2)^3 - 3(\alpha\beta)^2(\alpha^2 + \beta^2)$$
$$= \left(\frac{b^2 - 2ac}{a^2}\right)^3 - 3\frac{c^2}{a^2}\left(\frac{b^2 - 2ac}{a^2}\right) = \mathbf{\frac{(b^2 - 2ac)\left[(b^2 - 2ac)^2 - 3a^2c^2\right]}{a^6}}$$

---

### 3(d) Solve the inequality $-3 < 4 - 7x < 18$ and graph the solution set. [5 Marks]

**Solution:**
Subtract $4$ from all parts:
$$-7 < -7x < 14$$
Divide by $-7$ (reversing inequality signs):
$$1 > x > -2 \implies \mathbf{-2 < x < 1}$$
- **Solution Set**: $(-2, 1)$
- **Number Line Graph**: Open circles at $-2$ and $1$, with the segment between $-2$ and $1$ shaded:
  `---o============o--->  (-2 < x < 1)`

---

## Question 4 (20 Marks)

### 4(a) Evaluate: $\lim_{x \to 0} \frac{\sqrt{1+x} - 1}{x}$ [5 Marks]

**Solution:**
Rationalizing the numerator:
$$\lim_{x \to 0} \frac{\sqrt{1+x} - 1}{x} \cdot \frac{\sqrt{1+x} + 1}{\sqrt{1+x} + 1} = \lim_{x \to 0} \frac{(1+x) - 1}{x(\sqrt{1+x} + 1)} = \lim_{x \to 0} \frac{1}{\sqrt{1+x} + 1} = \frac{1}{1 + 1} = \mathbf{\frac{1}{2}}$$

---

### 4(b) A rock thrown into a lake produces a circular ripple whose radius increases at $3\text{ m/s}$. How fast is the area increasing when $r = 10\text{ m}$? [5 Marks]

**Solution:**
Area of circle $A = \pi r^2$, given $\frac{dr}{dt} = 3\text{ m/s}$ and $r = 10\text{ m}$:
$$\frac{dA}{dt} = 2\pi r \frac{dr}{dt} = 2\pi (10)(3) = \mathbf{60\pi\text{ m}^2/\text{s} \approx 188.5\text{ m}^2/\text{s}}$$

---

### 4(c) Evaluate: $\int \frac{dx}{1 + \cos^2 x}$ [5 Marks]

**Solution:**
Divide numerator and denominator by $\cos^2 x$:
$$I = \int \frac{\sec^2 x \, dx}{\sec^2 x + 1} = \int \frac{\sec^2 x \, dx}{(1 + \tan^2 x) + 1} = \int \frac{\sec^2 x \, dx}{2 + \tan^2 x}$$
Substitute $t = \tan x \implies dt = \sec^2 x \, dx$:
$$I = \int \frac{dt}{(\sqrt{2})^2 + t^2} = \mathbf{\frac{1}{\sqrt{2}}\tan^{-1}\left(\frac{\tan x}{\sqrt{2}}\right) + C}$$

---

### 4(d) Find the area enclosed by the circle $x^2 + y^2 = a^2$. [5 Marks]

**Solution:**
By symmetry across all 4 quadrants, the total area is $4$ times the first-quadrant area ($0 \le x \le a$, $y = \sqrt{a^2 - x^2}$):
$$\text{Area} = 4 \int_0^a \sqrt{a^2 - x^2}\,dx = 4\left[\frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{x}{a}\right)\right]_0^a$$
$$= 4\left[0 + \frac{a^2}{2}\cdot\frac{\pi}{2} - 0\right] = \mathbf{\pi a^2\text{ sq. units}}$$
