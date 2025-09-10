# JS NOTES

## GET COMFY WITH
1. Querying (getElementById, querySelector, querySelectorAll)
2. Updating styles/text (.style, .innerText, .innerHTML, .classList)
3. Creating/removing elements (createElement, appendChild, remove)
4. Event listeners (addEventListener, bubbling, delegation)

## DOM TRAVERSAL / SELECTING ELEMENTS
1. Collections
- getElementById = returns 1 node
- getElementsByClassName = returns HTMLcollection (live list of node) (might need Array.from)
- getElementsByTagName = returns collection (live)
- querySelector = return first exact one node
- querySelectorAll = returns nodelist (static)

# DOM EVENTS
- "click" → when an element is clicked
- "mouseover" → when mouse hovers
- "mouseout" → when mouse leaves
- "keydown" → when a key is pressed
- "keyup" → when a key is released
- "input" → when typing inside input field
- "submit" → when a form is submitted
# DOM EVENT LISTENERS 
- addEventListener
- bubbling
- delegation

## DOM Manipulate
## DOM Event Listener

## ASYNC/AWAIT

## EVENTS









# EXTRA INFOS

## TRAVERSING
🔹 Traversing Upwards (towards ancestors)

element.parentNode → the parent node (can be element, document, etc.)

element.parentElement → the parent element (ignores things like text/document nodes)

element.closest(selector) → finds the nearest ancestor (including itself) that matches a CSS selector

🔹 Traversing Downwards (towards children)

element.children → HTMLCollection of child elements (no text/comment nodes)

element.childNodes → NodeList of all child nodes (includes text, comments, etc.)

element.firstChild → first child node (might be text)

element.firstElementChild → first child element

element.lastChild → last child node

element.lastElementChild → last child element

🔹 Traversing Sideways (siblings)

element.nextSibling → next node at the same level (could be text, comment, etc.)

element.nextElementSibling → next element sibling

element.previousSibling → previous node at the same level

element.previousElementSibling → previous element sibling

🔹 Traversing Collections

document.getElementById(id) → get element by ID

document.getElementsByClassName(className) → live HTMLCollection of elements

document.getElementsByTagName(tagName) → live HTMLCollection of elements

document.querySelector(selector) → first matching element

document.querySelectorAll(selector) → static NodeList of matching elements

🔹 Other useful traversal tricks

element.hasChildNodes() → true/false if it has any child nodes

element.nodeName → tag name (like DIV, P)

element.nodeType → type of node (1 = element, 3 = text, etc.)