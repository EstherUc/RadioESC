import type { IFilterOption } from "../types/filterTypes";

const ENVIRONMENT = "development";


const API_URL = "https://de1.api.radio-browser.info/json";

const ENDPOINTS = {
    SEARCH: "/stations/search", 
    TAGS: "/tags",
    COUNTRIES: "/countries",
    LANGUAGES: "/languages",
};



const GENRE_OPTIONS: IFilterOption[] = [
    {
        textLabel: "Rock",
        optionValue: "rock"
    },
    {
        textLabel: "Pop",
        optionValue: "pop"
    },
    {
        textLabel: "Dance",
        optionValue: "dance"
    },
    {
        textLabel: "Funky",
        optionValue: "funky"
    },
    {
        textLabel: "Electronic",
        optionValue: "electronic"
    },
    {
        textLabel: "Chillout",
        optionValue: "chillout"
    },
    {
        textLabel: "House",
        optionValue: "house"
    },
    {
        textLabel: "Techno",
        optionValue: "techno"
    },
    {
        textLabel: "70's",
        optionValue: "70s"
    },
    {
        textLabel: "80's",
        optionValue: "80s"
    },
    {
        textLabel: "90's",
        optionValue: "90s"
    },
    {
        textLabel: "00's",
        optionValue: "00s"
    }
];



export {
    ENVIRONMENT,
    API_URL,
    ENDPOINTS,
    GENRE_OPTIONS
}