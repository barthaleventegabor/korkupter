/*
* File: cylinder.js
* Author: Bartha Levente Gábor
* Copyright: 2026, Bartha Levente Gábor
* Group: Szoft II-N
* Date: 2026-03-18
* Github: https://github.com/barthaleventegabor/
* Licenc: MIT
*/

function calcVolume(radius, height){    
    const volume = Math.PI * Math.pow(radius, 2) * height;
    return volume;
}

export { calcVolume }