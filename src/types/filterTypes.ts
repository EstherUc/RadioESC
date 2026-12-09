
//para definir como es cada opción individual (del botón y su valor)
export interface IFilterOption{
    textLabel: string;
    optionValue: string;
};


export type FilterCategory = "genre" | "country" | "language";


export type SortOrder = "asc" | "desc";