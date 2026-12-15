export const offices = [
  {
    title: "UAE, Dubai",
    coordinates: "25.18143734762518,55.26224160185015",
    address: "Churchill Tower, 6th floor, 615, Business Bay",
    phone: "+971 56 179 1863",
    telephone: "+971561791863",
    email: "info@mediamantraconsulting.com",
  },
  {
    title: "India HQ, Gurugram",
    coordinates: "28.44633870222007,77.04023876931412",
    address:
      "Ground floor, Plot no. 63, Institutional Area, Sector 32, Gurugram, Haryana 122001",
    phone: "+91 99907 95002",
    telephone: "+919990795002",
    email: "",
  },
  {
    title: "Australia",
    coordinates: "-31.416492084606112,151.4118532090098",
    address: "16 Earl Street, Hunters Hill, NSW 2110",
    phone: "",
    telephone: "",
    email: "",
  },
];

export const founderEmail = "udit@mediamantra.net";

export const contactEmails = offices.map((office) => office.email);
