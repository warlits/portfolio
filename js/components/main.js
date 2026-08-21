/* NAVIGATION IMPORTS*/
import { Nav } from "./nav.js";
import { MenuTriggers } from "../triggers/menuTriggers.js";

/* HERO IMPORTS*/


/* NAVIVATION FUNCTIONS */
const nav = document.querySelector("#nav");
nav.innerHTML = Nav();

MenuTriggers();

/* HERO FUNCTIONS */