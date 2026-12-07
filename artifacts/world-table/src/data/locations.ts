// SAMPLE COVERAGE ONLY. Not real providers, kitchens or delivery partners.
export type Mode = "delivery" | "pickup";

export interface Area {
  id: string;
  name: string;
  region: string;
  delivery: string[]; // countries with sample delivery coverage
  pickup: string[];
}

const all = ["Nigeria", "Ghana", "Senegal"];

export const AREAS: Area[] = [
  { id: "lekki", name: "Lekki", region: "Lagos State, Nigeria", delivery: [...all, "Japan", "Italy", "Lebanon", "Thailand"], pickup: [...all, "Spain", "Japan", "Korea", "India"] },
  { id: "ikeja", name: "Ikeja", region: "Lagos State, Nigeria", delivery: [...all, "India", "China", "USA"], pickup: [...all, "Ethiopia", "Lebanon", "Turkey"] },
  { id: "victoria-island", name: "Victoria Island", region: "Lagos State, Nigeria", delivery: [...all, "Spain", "Japan", "France", "Italy", "Mexico", "Peru"], pickup: [...all, "Spain", "Japan", "France", "Brazil", "Morocco", "Vietnam"] },
  { id: "surulere", name: "Surulere", region: "Lagos State, Nigeria", delivery: [...all, "Jamaica"], pickup: ["Nigeria", "Ghana", "China"] },
  { id: "madrid", name: "Madrid", region: "Spain", delivery: ["Spain", "Peru", "Mexico", "Japan", "Morocco", "Nigeria"], pickup: ["Spain", "Italy", "France", "Turkey"] },
  { id: "tokyo", name: "Tokyo", region: "Japan", delivery: ["Japan", "Korea", "China", "Thailand", "Vietnam"], pickup: ["Japan", "Italy", "India", "Spain"] },
  { id: "london", name: "London", region: "United Kingdom", delivery: ["Nigeria", "India", "Jamaica", "Turkey", "Vietnam", "Ethiopia"], pickup: ["Nigeria", "Ghana", "Lebanon", "Greece", "Japan"] },
  { id: "accra", name: "Accra", region: "Ghana", delivery: ["Ghana", "Nigeria", "Lebanon", "China"], pickup: ["Ghana", "Senegal", "India"] },
];
