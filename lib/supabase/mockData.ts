// Mock Data to display when Supabase database is not populated

export const MOCK_COLLECTIONS = [
  { id: "col_1", handle: "novedades", title: "Novedades" },
  { id: "col_2", handle: "ropa-interior", title: "Ropa Interior" },
  { id: "col_3", handle: "pijamas", title: "Pijamas" },
  { id: "col_4", handle: "ofertas", title: "Ofertas" },
];

export const MOCK_PRODUCTS = [
  {
    id: "prod_1",
    handle: "conjunto-lenceria-encaje-negro",
    title: "Conjunto Lencería Encaje",
    description: "Elegante conjunto de lencería de dos piezas con detalles de encaje floral.",
    thumbnail: "https://images.unsplash.com/photo-1617331140180-e8262094733a?q=80&w=600&auto=format&fit=crop",
    categories: [{ id: "cat_1", name: "Ropa Interior" }],
    options: [
      { id: "opt_1", title: "Talla", values: [{ id: "val_1", value: "S" }, { id: "val_2", value: "M" }, { id: "val_3", value: "L" }] },
      { id: "opt_2", title: "Color", values: [{ id: "val_4", value: "Negro" }] }
    ],
    variants: [
      {
        id: "var_1",
        title: "S / Negro",
        prices: [{ amount: 8900, currency_code: "pen" }],
        calculated_price: 89,
        options: [{ option_id: "opt_1", value: "S" }, { option_id: "opt_2", value: "Negro" }]
      },
      {
        id: "var_2",
        title: "M / Negro",
        prices: [{ amount: 8900, currency_code: "pen" }],
        calculated_price: 89,
        options: [{ option_id: "opt_1", value: "M" }, { option_id: "opt_2", value: "Negro" }]
      }
    ],
    price: { calculated_price: 89, currency_code: "PEN" }
  },
  {
    id: "prod_2",
    handle: "pijama-seda-blanca",
    title: "Pijama de Seda Clásica",
    description: "Pijama de seda suave y ligera de dos piezas para un descanso perfecto.",
    thumbnail: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop",
    categories: [{ id: "cat_2", name: "Pijamas" }],
    options: [
      { id: "opt_1", title: "Talla", values: [{ id: "val_1", value: "M" }, { id: "val_2", value: "L" }] }
    ],
    variants: [
      {
        id: "var_3",
        title: "M",
        prices: [{ amount: 12000, currency_code: "pen" }],
        calculated_price: 120,
        options: [{ option_id: "opt_1", value: "M" }]
      }
    ],
    price: { calculated_price: 120, currency_code: "PEN" }
  },
  {
    id: "prod_3",
    handle: "bata-descanso-verde",
    title: "Bata de Descanso Premium",
    description: "Bata súper cómoda en tono verde oliva con cinturón ajustable.",
    thumbnail: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop",
    categories: [{ id: "cat_2", name: "Pijamas" }],
    options: [
      { id: "opt_1", title: "Talla", values: [{ id: "val_1", value: "Única" }] }
    ],
    variants: [
      {
        id: "var_4",
        title: "Única",
        prices: [{ amount: 14500, currency_code: "pen" }],
        calculated_price: 145,
        options: [{ option_id: "opt_1", value: "Única" }]
      }
    ],
    price: { calculated_price: 145, currency_code: "PEN" }
  },
  {
    id: "prod_4",
    handle: "top-deportivo-transpirable",
    title: "Top Deportivo Transpirable",
    description: "Soporte perfecto y estilo para tus rutinas de ejercicio diario.",
    thumbnail: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=600&auto=format&fit=crop",
    categories: [{ id: "cat_1", name: "Ropa Interior" }, { id: "cat_3", name: "Deportivo" }],
    options: [
      { id: "opt_1", title: "Talla", values: [{ id: "val_1", value: "S" }, { id: "val_2", value: "M" }] }
    ],
    variants: [
      {
        id: "var_5",
        title: "S",
        prices: [{ amount: 6500, currency_code: "pen" }],
        calculated_price: 65,
        options: [{ option_id: "opt_1", value: "S" }]
      }
    ],
    price: { calculated_price: 65, currency_code: "PEN" }
  }
];
