const menuConfig = (role) => {

  if (role === "admin") {
    return [
      { nom: "Dashboard", lien: "/dashboard" },
      { nom: "Utilisateurs", lien: "/admin/users" },

      { nom: "Poissons", lien: "/poissons" },
      { nom: "Bassins", lien: "/bassins" },
      { nom: "Stock", lien: "/stock" },
      { nom: "Alimentation", lien: "/alimentations" },
      { nom: "Mortalité", lien: "/mortalites" },
      { nom: "Ventes", lien: "/ventes" },
    ];
  }

  if (role === "cooperative") {
    return [
      { nom: "Dashboard Global", lien: "/dashboard" },
      { nom: "Bassins", lien: "/bassins" },
      { nom: "Stock", lien: "/stock" },
      { nom: "Mortalité", lien: "/mortalites" },
      { nom: "Ventes", lien: "/ventes" },
    ];
  }

  if (role === "eleveur") {
    return [
      { nom: "Dashboard", lien: "/dashboard" },
      { nom: "Poissons", lien: "/poissons" },
      { nom: "Bassins", lien: "/bassins" },
      { nom: "Stock", lien: "/stock" },
      { nom: "Alimentation", lien: "/alimentations" },
      { nom: "Mortalité", lien: "/mortalites" },
      { nom: "Ventes", lien: "/ventes" },
    ];
  }

  return [];
};

export default menuConfig;