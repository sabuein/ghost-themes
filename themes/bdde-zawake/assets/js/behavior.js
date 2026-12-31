import { initCart, triggerMovement } from "./resources/extensions.js";

initCart();

let xyz = document.getElementsByClassName("shelf-content"),
    leftiez = document.querySelectorAll("span.left.arrows"),
    rightiez = document.querySelectorAll("span.right.arrows"),
    degree = 150;

triggerMovement(leftiez, rightiez, xyz, degree);
