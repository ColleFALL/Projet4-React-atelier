import React, { useState, useEffect } from "react";
import TabBouton from "./TabBouton";
import TabContent from "./TabContent";

function NavbarTabs() {
  //  Charger les onglets depuis localStorage (ou valeurs par défaut)
  const [tabs, setTabs] = useState(() => {
    const savedTabs = localStorage.getItem("tabs");
    return savedTabs
      ? JSON.parse(savedTabs)
      : [
          { name: "Accueil", content: "Bienvenue sur l'accueil !" },
          { name: "Profil", content: "Voici votre profil." },
          { name: "Contact", content: "Contactez-nous ici." },
        ];
  });

  const [activeTab, setActiveTab] = useState("Accueil");

  // États pour le formulaire
  const [newTabName, setNewTabName] = useState("");
  const [newTabContent, setNewTabContent] = useState("");
  const [showForm, setShowForm] = useState(false);

  //  Sauvegarde automatique dans localStorage
  useEffect(() => {
    localStorage.setItem("tabs", JSON.stringify(tabs));
  }, [tabs]);

  //  Ajouter un onglet
  const addTab = () => {
    if (!newTabName) return;

    const newTab = {
      name: newTabName,
      content: newTabContent || "Pas de contenu",
    };

    setTabs([...tabs, newTab]);
    setActiveTab(newTabName);
    setNewTabName("");
    setNewTabContent("");
    setShowForm(false);
  };

  return (
    <div className="container mt-5 ">
      {/*  Barre d’onglets */}
      <ul className="nav nav-tabs mb-3">
        {tabs.map((tab) => (
          <TabBouton
            key={tab.name}
            name={tab.name}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        ))}

        {/*  Bouton + */}
        <li className="nav-item">
          <button
            className="nav-link"
            onClick={() => setShowForm(!showForm)}
            title="Ajouter un onglet"
          >
            +
          </button>
        </li>
      </ul>

      {/*  Contenu de l’onglet actif */}
      <TabContent activeTab={activeTab} tabs={tabs} />

      {/* Formulaire d’ajout stylé en ligne */}
      {showForm && (
        <form
          className="d-flex align-items-center gap-2 mt-3 p-3 border rounded bg-light flex-wrap"
          onSubmit={(e) => {
            e.preventDefault();
            addTab();
          }}
        >
          <input
            type="text"
            className="form-control w-auto"
            placeholder="Nom de l'onglet"
            value={newTabName}
            onChange={(e) => setNewTabName(e.target.value)}
            required
          />
          <input
            type="text"
            className="form-control w-50"
            placeholder="Contenu de l'onglet"
            value={newTabContent}
            onChange={(e) => setNewTabContent(e.target.value)}
          />
          <button type="submit" className="btn btn-success">
            Ajouter
          </button>
        </form>
      )}
    </div>
  );
}

export default NavbarTabs;
