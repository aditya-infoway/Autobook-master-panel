import { baseNavigationObj } from "../baseNavigation";
import { NavigationTree } from "@/@types/navigation";

export const registration: NavigationTree = {
  ...baseNavigationObj["registration"],
  childs: [
    {
      id: "registration",
      type: "item",
      path: "/registration/companyregister",
      title: "Company Register",
      transKey: "Company Register",
      icon: "registration.new",
    },
  
  ],
};
