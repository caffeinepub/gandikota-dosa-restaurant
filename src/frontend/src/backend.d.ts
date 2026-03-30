import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    id: bigint;
    name: string;
    message: string;
}
export interface Rating {
    id: bigint;
    name: string;
    comment: string;
    stars: bigint;
}
export interface backendInterface {
    deleteMessage(id: bigint): Promise<void>;
    deleteRating(id: bigint): Promise<void>;
    getAllMessages(): Promise<Array<Message>>;
    getAllRatings(): Promise<Array<Rating>>;
    getAverageRating(): Promise<number>;
    submitMessage(name: string, message: string): Promise<boolean>;
    submitRating(stars: bigint, name: string, comment: string): Promise<boolean>;
}
