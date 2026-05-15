export interface Product {
    id: number;
    name: string;
    price?: number;
    description?: string;
    createdAt?: Date | string;
}

export interface CreateProductInput {
    name: string;
    price?: number;
    description?: string;
}

export interface UpdateProductInput {
    name?: string;
    price?: number;
    description?: string;
}