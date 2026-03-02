import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    name: string;
    tags: Array<string>;
    description: string;
    imageUrl?: string;
    price: bigint;
}
export interface backendInterface {
    addProduct(category: string, name: string, description: string, tags: Array<string>, price: bigint, imageUrl: string | null): Promise<bigint>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    searchProducts(searchTerm: string): Promise<{
        bouquets: Array<Product>;
        tShirtTypes: Array<Product>;
        giftCombos: Array<Product>;
        namePlates: Array<Product>;
        cardOccasions: Array<Product>;
    }>;
    submitCustomOrderInquiry(name: string, contactNumber: string, occasion: string, productInterest: string, specialMessage: string): Promise<bigint>;
}
