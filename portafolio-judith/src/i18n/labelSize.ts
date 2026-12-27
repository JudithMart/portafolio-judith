// Las etiquetas largas, como HERRAMIENTAS, se reducen para caber en el botón.
export const labelSize = (label: string) =>
  label.length > 10 ? "text-[11px] md:text-sm" : "text-sm md:text-base";
