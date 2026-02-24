import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactFormEntry {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export type Time = bigint;
export interface backendInterface {
    getContactFormEntries(): Promise<Array<ContactFormEntry>>;
    getContactFormEntryByIndex(index: bigint): Promise<ContactFormEntry>;
    submitContactForm(name: string, email: string, message: string): Promise<void>;
}
