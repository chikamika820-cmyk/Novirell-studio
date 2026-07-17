export type Treatment = {
  number: string;
  name: string;
  description: string;
  duration: string;
  price: string;
};

export const treatments: Treatment[] = [
  {
    number: "01",
    name: "Augenbrauen färben",
    description:
      "Sanfte Färbung mit hautschonenden Pigmenten — für definierte, dichte Brauen, abgestimmt auf Hautton und Haarfarbe.",
    duration: "20 Min.",
    price: "ab 18 €",
  },
  {
    number: "02",
    name: "Wimpern färben",
    description:
      "Tiefschwarze oder braune Färbung bis in die Spitzen. Der Mascara-Effekt, der morgens schon da ist.",
    duration: "25 Min.",
    price: "ab 22 €",
  },
  {
    number: "03",
    name: "Browlifting & Lamination",
    description:
      "Brauenhärchen werden in Form gelegt, fixiert und gefärbt — für den vollen, gebürsteten Editorial-Look über Wochen.",
    duration: "50 Min.",
    price: "ab 49 €",
  },
  {
    number: "04",
    name: "Lash Lifting",
    description:
      "Natürlicher Schwung von der Wurzel an, inklusive Färbung und Keratin-Pflege. Hält sechs bis acht Wochen.",
    duration: "60 Min.",
    price: "ab 59 €",
  },
  {
    number: "05",
    name: "Henna Brows",
    description:
      "Färbung mit Henna, die auch die Haut leicht schattiert — für einen weichen Puder-Effekt mit mehr Tiefe.",
    duration: "40 Min.",
    price: "ab 39 €",
  },
  {
    number: "06",
    name: "Brauen-Styling komplett",
    description:
      "Vermessung, Zupfen, Färben und Finish in einem Termin — unser Signature-Treatment für den perfekten Rahmen.",
    duration: "45 Min.",
    price: "ab 42 €",
  },
];
