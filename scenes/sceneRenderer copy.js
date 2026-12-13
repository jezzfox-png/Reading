const colourMap = {

    red: {
        main: "#d32f2f",
        light: "#ef5350"
    },

    green: {
        main: "#388e3c",
        light: "#66bb6a"
    },

    blue: {
        main: "#1976d2",
        light: "#64b5f6"
    },

    grey: {
        main: "#757575",
        light: "#bdbdbd"
    }

};







async function renderScene(
 animal,
 colour,
 prop,
 position
) {

let animalSvgText =
 await loadSvg(
   `objects/${animal}.svg`
 );

const palette =
 colourMap[colour];

animalSvgText =
 animalSvgText
 .replace(
   /--colour-main:\s*[^;]+;/,
   `--colour-main:${palette.main};`
 )
 .replace(
   /--colour-light:\s*[^;]+;/,
   `--colour-light:${palette.light};`
 );


 let propSvgText =
 await loadSvg(
   `props/${prop}.svg`
 );

propSvgText =
 propSvgText
 .replace(
   /--colour-main:\s*[^;]+;/,
   `--colour-main:${palette.main};`
 )
 .replace(
   /--colour-light:\s*[^;]+;/,
   `--colour-light:${palette.light};`
 );

 const parser =
 new DOMParser();

 const animalDoc =
 parser.parseFromString(
 animalSvgText,
 "image/svg+xml"
 );

 const propDoc =
 parser.parseFromString(
 propSvgText,
 "image/svg+xml"
 );

 const animalRoot =
 animalDoc.documentElement;

 const propRoot =
 propDoc.documentElement;

 const animalStyle =
 animalRoot.querySelector(
 "style"
 )?.outerHTML ?? "";

 const propStyle =
 propRoot.querySelector(
 "style"
 )?.outerHTML ?? "";

 const feet =
 animalRoot.querySelector(
 "#anchor-feet"
 );

 const propAnchor =
 propRoot.querySelector(
 position === "in"
 ? "#anchor-in"
 : "#anchor-on"
 );

 const feetX =
 Number(
 feet.getAttribute("cx")
 );

 const feetY =
 Number(
 feet.getAttribute("cy")
 );

 const anchorX =
 Number(
 propAnchor.getAttribute("cx")
 );

 const anchorY =
 Number(
 propAnchor.getAttribute("cy")
 );

 const subjectBounds =
 getRectInfo(
 animalRoot.querySelector(
 "#subject-bounds"
 )
 );

 const propBounds =
 getRectInfo(
 propRoot.querySelector(
 "#prop-bounds"
 )
 );

 let scale = 1;

 if (
 position === "in"
 ) {

 const interior =
 getRectInfo(
 propRoot.querySelector(
 "#interior-bounds"
 )
 );

 scale =
 Math.min(
 interior.width /
 subjectBounds.width,

 interior.height /
 subjectBounds.height
 );
 }
 else {

 scale = 0.75;
 }

 const PROP_Y_OFFSET =
 220;

 const ON_SURFACE_OFFSET =
 40;

 const translateX =
 anchorX -
 (feetX * scale);

 const translateY =
 anchorY +
 PROP_Y_OFFSET -
 (feetY * scale) +
 (
 position === "on"
 ? ON_SURFACE_OFFSET
 : 0
 );

 const animalBounds = {

 x:
 translateX +
 (
 subjectBounds.x *
 scale
 ),

 y:
 translateY +
 (
 subjectBounds.y *
 scale
 ),

 width:
 subjectBounds.width *
 scale,

 height:
 subjectBounds.height *
 scale
 };

 const transformedPropBounds = {

 x:
 propBounds.x,

 y:
 propBounds.y +
 PROP_Y_OFFSET,

 width:
 propBounds.width,

 height:
 propBounds.height
 };

 const minX =
 Math.min(
 animalBounds.x,
 transformedPropBounds.x
 );

 const minY =
 Math.min(
 animalBounds.y,
 transformedPropBounds.y
 );

 const maxX =
 Math.max(
 animalBounds.x +
 animalBounds.width,

 transformedPropBounds.x +
 transformedPropBounds.width
 );

 const maxY =
 Math.max(
 animalBounds.y +
 animalBounds.height,

 transformedPropBounds.y +
 transformedPropBounds.height
 );

 const sceneWidth =
 maxX - minX;

 const sceneHeight =
 maxY - minY;

 const PADDING =
 40;

 const fitScale =
 Math.min(
 (1000 - PADDING * 2) /
 sceneWidth,

 (1000 - PADDING * 2) /
 sceneHeight
 );

const centreX =
 minX +
 sceneWidth / 2;

const BOTTOM_MARGIN = 70;

const offsetX =
 500 -
 (centreX * fitScale);

const offsetY =
 (
 1000 -
 BOTTOM_MARGIN
 ) -
 (
 maxY * fitScale
 );

 const animalContent =
 animalRoot.innerHTML;

 let sceneContent = "";

 if (
 position === "in"
 ) {

 const openBack =
 propRoot.querySelector(
 "#open-back"
 );

 const openFront =
 propRoot.querySelector(
 "#open-front"
 );

 sceneContent = `
 <g transform="
 translate(
 0
 ${PROP_Y_OFFSET}
 )
 ">
 ${openBack?.outerHTML ?? ""}
 </g>

 <g transform="
 translate(
 ${translateX}
 ${translateY}
 )
 scale(
 ${scale}
 )
 ">
 ${animalContent}
 </g>

 <g transform="
 translate(
 0
 ${PROP_Y_OFFSET}
 )
 ">
 ${openFront?.outerHTML ?? ""}
 </g>
 `;
 }
 else {

 const closed =
 propRoot.querySelector(
 "#closed"
 );

 sceneContent = `
 <g transform="
 translate(
 0
 ${PROP_Y_OFFSET}
 )
 ">
 ${closed?.outerHTML ?? ""}
 </g>

 <g transform="
 translate(
 ${translateX}
 ${translateY}
 )
 scale(
 ${scale}
 )
 ">
 ${animalContent}
 </g>
 `;
 }

 return `
 <svg
 xmlns="http://www.w3.org/2000/svg"
 viewBox="0 0 1000 1000"
 preserveAspectRatio="xMidYMid meet">

 ${propStyle}

 ${animalStyle}

<g transform="
 translate(
 ${offsetX}
 ${offsetY}
 )
 scale(
 ${fitScale}
 )
 ">
 ${sceneContent}
 </g>

 </svg>
 `;
}


async function loadSvg(
 path
) {

 const response =
 await fetch(
 path
 );

 if (
 !response.ok
 ) {
 throw new Error(
 `Failed to load ${path}`
 );
 }

 return await response.text();
}


function getRectInfo(
 rect
) {

 return {

 x: Number(
 rect.getAttribute(
 "x"
 )
 ),

 y: Number(
 rect.getAttribute(
 "y"
 )
 ),

 width: Number(
 rect.getAttribute(
 "width"
 )
 ),

 height: Number(
 rect.getAttribute(
 "height"
 )
 )
 };
}