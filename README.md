# Bunk Calculator 

A simple web app that shows your attendance percentage and tells you how many classes you can skip (bunk) while keeping 75% attendance, or how many classes you must attend to get back to 75%.

## Features

- Enter the number of classes you have **attended** and the number of classes **held**.
- Shows your current attendance percentage.
- If you are at 75% or above, shows how many classes you can bunk.
- If you are below 75%, shows how many classes you must attend to get back to 75%.
- Shows how many more classes you can safely bunk.
- Runs fully in the browser, with no installation or backend.

## How to use

1.Open `index.html` in any web browser.

2.Enter the classes** attended**.

3.Enter the total classes ** held**.

4.Click the check button to see the result.

## How it works 

**Attendance percentage**

```js
const percent=(attended/held)*100;
```
**If attendance is 75% or more:** classes you can bunk

```js
let canBunk = Math.floor(attended/0.75-held);
```
The most classes the semester can reach while you stay at 75% (if you attend no more) is `attended/0.75`. Subtract the classes already held to get how many more you can miss.`Math.floor` rounds down because you cannot bunk part of a class.

**If attendance is below 75%:** classes you must attend

```js
let need = 3*held -4*attended;
```
This comes from solving `(attended + x)/ (held + x )>=0.75`.

**Showing the result**

```js
result.innerText = percent.toFixed(2)+"%-"+ message;
```

## Examples

|Attended|Held|Attendance|Result|
|---|---|---|---|
|18|22|81.82%|You can bunk 2 classes|
|30|36|83.33%|You can bunk 4 classes|
|15|24|62.50%|Attend the next 12 classes|

## Project Structure

```
Bunk-Calculator/
|-index.html #page structure and input fields
|-style.css #styling
|-app.js # calculation logic and DOM updates
```

## Technologies used

- HTML
- CSS
- JavaScript

## Author
NISTHA


