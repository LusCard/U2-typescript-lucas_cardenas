import { Person } from "./3interfaz_basica";

type PersonOption = Omit<Person, "lastName"> &
  Partial<Pick<Person, "lastName">>;

let LucasOption: PersonOption = {
  firstName: "Lucas",
};
