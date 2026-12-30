"use client";

import type { Project } from "@/lib/portfolio-data";
import { Stack, useProjectGallery } from "./featured-project";

const folder = "/images/projects/restodash/";
export const restoDash: Project = {
  title: "RestoDash",
  metric: "Full-stack web application",
  description: "A French-language restaurant app that helps staff reserve tables, take orders and track payments while managers monitor sales and ingredient stocks.",
  image: folder + "floor-plan.png",
  accent: "linear-gradient(145deg, #183d36, #121618)",
  tags: ["C#", "ASP.NET Core", "Microsoft SQL Server", "Bootstrap"],
  codeHref: "https://github.com/Yassine366-ux/RestoDash",
  demoHref: "#contact",
};

const screens = [
  {
    src: restoDash.image,
    title: "Interactive floor plan",
    caption: "Staff can check table capacity and availability across the main dining room, terrace, VIP area and family area.",
  },
  {
    src: folder + "sales.png",
    title: "Sales dashboard",
    caption: "The dashboard shows seven days of payments alongside low-stock alerts. Figures shown are demonstration data.",
  },
  {
    src: folder + "recipes.png",
    title: "Recipes and costs",
    caption: "Each recipe lists ingredient quantities, preparation steps and the ingredient cost per serving.",
  },
  {
    src: folder + "inventory.png",
    title: "Inventory",
    caption: "Staff can compare stock levels with minimum quantities and check expiry dates.",
  },
];

export function RestoDashDetails() {
  const { thumbnails, lightbox } = useProjectGallery(screens);
  return (
    <div className="monitoring-details">
      <p className="monitoring-meta">EMSI Rabat · 4IIR G22 · .NET engineering project</p>
      <h3>From reservation to payment</h3>
      <p>
        Yassine Azouanat and Imad Ait Lahcen built RestoDash for restaurant teams.
        During service, staff can look up a customer, reserve a table and record a
        dine-in, takeaway or delivery order. The dashboard brings recent orders,
        payments and low-stock alerts together.
      </p>
      <h3>Inside RestoDash</h3>
      {thumbnails}
      <h3>Application architecture</h3>
      <p>
        ASP.NET Core MVC on .NET 10 handles requests. Razor views and Bootstrap
        render the French interface, and ASP.NET Core Identity manages sign-in.
        Entity Framework Core 10 maps the restaurant data to SQL Server.
      </p>
      <h3>How inventory works</h3>
      <p>
        Recipes link dishes to ingredients and their required quantities.
        Managers can see which ingredients have reached their stock threshold
        and update dish availability before the next order.
      </p>
      <Stack tags={restoDash.tags} />
      {lightbox}
    </div>
  );
}
