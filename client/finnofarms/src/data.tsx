import { Product } from "./types";

export const bestsellervegdata: Product[] = [
  {
    id: "pbsg1",
    name: "Fresh Green Leaf Lettuce",
    slug: "fresh-green-leaf-lettuce",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-1.png",
      original: "/assets/images/products/p-1-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-1-1.png",
        original: "/assets/images/products/p-1-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-1-2.png",
        original: "/assets/images/products/p-1-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-1-3.png",
        original: "/assets/images/products/p-1-3.png",
      },
    ],
    quantity: 70,
    price: 2.74,
    sale_price: 2.64,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Cilantro",
        slug: "cilantro",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
  },
  {
    id: "pbsg2",
    name: "Leafy Romaine Mixed Lettuce",
    slug: "leafy-romaine-mixed-lettuce",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-2.png",
      original: "/assets/images/products/p-2-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-2-1.png",
        original: "/assets/images/products/p-2-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-2-2.png",
        original: "/assets/images/products/p-2-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-2-3.png",
        original: "/assets/images/products/p-2-3.png",
      },
    ],
    quantity: 70,
    price: 2.74,
    sale_price: 2.5,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Cilantro",
        slug: "cilantro",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
  },
  {
    id: "pbsg3",
    name: "Fresh Express Iceberg Garden Salad Blend",
    slug: "fresh-express-iceberg-garden-salad-blend",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-3.png",
      original: "/assets/images/products/p-3-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-3-1.png",
        original: "/assets/images/products/p-3-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-3-2.png",
        original: "/assets/images/products/p-3-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-3-3.png",
        original: "/assets/images/products/p-3-3.png",
      },
    ],
    quantity: 70,
    price: null,
    sale_price: null,
    unit: "1 Bag",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Cilantro",
        slug: "cilantro",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
    product_type: "variable",
    max_price: 40,
    min_price: 25,
    variations: [
      {
        id: 8,
        attribute_id: 3,
        value: "12oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
      {
        id: 9,
        attribute_id: 3,
        value: "24oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
      {
        id: 10,
        attribute_id: 3,
        value: "36oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
    ],
    variation_options: [
      {
        id: 247,
        title: "12oz",
        price: 35,
        sale_price: null,
        quantity: "10",
        is_disable: 0,
        sku: "200101",
        options: [
          {
            name: "Available In",
            value: "12oz",
          },
        ],
      },
      {
        id: 248,
        title: "24oz",
        price: 35,
        sale_price: 25,
        quantity: "35",
        is_disable: 0,
        sku: "200102",
        options: [
          {
            name: "Available In",
            value: "24oz",
          },
        ],
      },
      {
        id: 249,
        title: "36oz",
        price: 40,
        sale_price: null,
        quantity: "25",
        is_disable: 0,
        sku: "200103",
        options: [
          {
            name: "Available In",
            value: "36oz",
          },
        ],
      },
    ],
  },
  {
    id: "pbsg4",
    name: "Organic Girl Lettuce",
    slug: "organic-girl-lettuce",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-4.png",
      original: "/assets/images/products/p-4-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-4-1.png",
        original: "/assets/images/products/p-4-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-4-2.png",
        original: "/assets/images/products/p-4-2.png",
      },
    ],
    quantity: 170,
    price: 1.5,
    sale_price: null,
    unit: "1 Bag",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Cilantro",
        slug: "cilantro",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
  },
  {
    id: "pbsg5",
    name: "Organic Spring Mix",
    slug: "organic-spring-mix",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-5.png",
      original: "/assets/images/products/p-5-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-5-1.png",
        original: "/assets/images/products/p-5-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-5-2.png",
        original: "/assets/images/products/p-5-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-5-3.png",
        original: "/assets/images/products/p-5-3.png",
      },
    ],
    quantity: 270,
    price: 3,
    sale_price: 2.6,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Cilantro",
        slug: "cilantro",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
  },
  {
    id: "pbsg6",
    name: "Organic Firm Fresh White Lettuce",
    slug: "organic-firm-fresh-white-lettuce",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-6.png",
      original: "/assets/images/products/p-6-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-6-1.png",
        original: "/assets/images/products/p-6-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-6-2.png",
        original: "/assets/images/products/p-6-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-6-3.png",
        original: "/assets/images/products/p-6-3.png",
      },
    ],
    quantity: 70,
    price: null,
    sale_price: null,
    unit: "1 each ",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Cilantro",
        slug: "cilantro",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
    product_type: "variable",
    max_price: 5,
    min_price: 3,
    variations: [
      {
        id: 8,
        attribute_id: 3,
        value: "12oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
      {
        id: 9,
        attribute_id: 3,
        value: "24oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
      {
        id: 10,
        attribute_id: 3,
        value: "36oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
    ],
    variation_options: [
      {
        id: 247,
        title: "12oz",
        price: 2,
        sale_price: null,
        quantity: "10",
        is_disable: 0,
        sku: "200101",
        options: [
          {
            name: "Available In",
            value: "12oz",
          },
        ],
      },
      {
        id: 248,
        title: "24oz",
        price: 4,
        sale_price: 3.5,
        quantity: "35",
        is_disable: 0,
        sku: "200102",
        options: [
          {
            name: "Available In",
            value: "24oz",
          },
        ],
      },
      {
        id: 249,
        title: "36oz",
        price: 5,
        sale_price: null,
        quantity: "25",
        is_disable: 0,
        sku: "200103",
        options: [
          {
            name: "Available In",
            value: "36oz",
          },
        ],
      },
    ],
  },
];

export const bestsellerfruitdata: Product[] = [
  {
    id: "pbsg15",
    name: "Calavo Fresh Avocados ",
    slug: "calavo-avocados-fresh-produce",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-8.png",
      original: "/assets/images/products/p-8-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-8-1.png",
        original: "/assets/images/products/p-8-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-8-2.png",
        original: "/assets/images/products/p-8-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-8-3.png",
        original: "/assets/images/products/p-8-3.png",
      },
    ],
    quantity: 70,
    price: null,
    sale_price: null,
    unit: "1 Bag",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Fruits",
        slug: "fruits",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
    product_type: "variable",
    max_price: 40,
    min_price: 25,
    variations: [
      {
        id: 8,
        attribute_id: 3,
        value: "12oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
      {
        id: 9,
        attribute_id: 3,
        value: "24oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
      {
        id: 10,
        attribute_id: 3,
        value: "36oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
    ],
    variation_options: [
      {
        id: 247,
        title: "12oz",
        price: 35,
        sale_price: null,
        quantity: "10",
        is_disable: 0,
        sku: "200101",
        options: [
          {
            name: "Available In",
            value: "12oz",
          },
        ],
      },
      {
        id: 248,
        title: "24oz",
        price: 35,
        sale_price: 25,
        quantity: "35",
        is_disable: 0,
        sku: "200102",
        options: [
          {
            name: "Available In",
            value: "24oz",
          },
        ],
      },
      {
        id: 249,
        title: "36oz",
        price: 40,
        sale_price: null,
        quantity: "25",
        is_disable: 0,
        sku: "200103",
        options: [
          {
            name: "Available In",
            value: "36oz",
          },
        ],
      },
    ],
  },
  {
    id: "pbsg16",
    name: "Fresh Cilantro",
    slug: "produce-cilantro-not-packed",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-9.png",
      original: "/assets/images/products/p-9-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-9-1.png",
        original: "/assets/images/products/p-9-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-9-2.png",
        original: "/assets/images/products/p-9-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-9-3.png",
        original: "/assets/images/products/p-9-3.png",
      },
    ],
    quantity: 70,
    price: null,
    sale_price: null,
    unit: "1 Bag",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Fruits",
        slug: "fruits",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
    product_type: "variable",
    max_price: 40,
    min_price: 25,
    variations: [
      {
        id: 8,
        attribute_id: 3,
        value: "12oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
      {
        id: 9,
        attribute_id: 3,
        value: "24oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
      {
        id: 10,
        attribute_id: 3,
        value: "36oz",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "12oz",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "24oz",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "36oz",
            },
          ],
        },
      },
    ],
    variation_options: [
      {
        id: 247,
        title: "12oz",
        price: 35,
        sale_price: null,
        quantity: "10",
        is_disable: 0,
        sku: "200101",
        options: [
          {
            name: "Available In",
            value: "12oz",
          },
        ],
      },
      {
        id: 248,
        title: "24oz",
        price: 35,
        sale_price: 25,
        quantity: "35",
        is_disable: 0,
        sku: "200102",
        options: [
          {
            name: "Available In",
            value: "24oz",
          },
        ],
      },
      {
        id: 249,
        title: "36oz",
        price: 40,
        sale_price: null,
        quantity: "25",
        is_disable: 0,
        sku: "200103",
        options: [
          {
            name: "Available In",
            value: "36oz",
          },
        ],
      },
    ],
  },
  {
    id: "pbsg17",
    name: "Gourmet Garden™ Lightly Dried Cilantro",
    slug: "gourmet-garden-lightly-dried-cilantro",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-10.png",
      original: "/assets/images/products/p-10-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-10-1.png",
        original: "/assets/images/products/p-10-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-10-2.png",
        original: "/assets/images/products/p-10-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-10-3.png",
        original: "/assets/images/products/p-10-3.png",
      },
    ],
    quantity: 70,
    price: 2.99,
    sale_price: 2.64,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Cilantro",
        slug: "cilantro",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
  },
  {
    id: "pbsg18",
    name: "Organic Green Cabbage",
    slug: "organic-green-cabbage",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-11.png",
      original: "/assets/images/products/p-11-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-11-1.png",
        original: "/assets/images/products/p-11-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-11-2.png",
        original: "/assets/images/products/p-11-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-11-3.png",
        original: "/assets/images/products/p-11-3.png",
      },
    ],
    quantity: 70,
    price: 1.99,
    sale_price: 1.5,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Vegetable",
        slug: "vegetable",
      },
    ],
  },
  {
    id: "pbsg19",
    name: "Green Giant Peas",
    slug: "green-giant-sugar-snap-peas",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-12.png",
      original: "/assets/images/products/p-12-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-12-1.png",
        original: "/assets/images/products/p-12-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-12-2.png",
        original: "/assets/images/products/p-12-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-12-3.png",
        original: "/assets/images/products/p-12-3.png",
      },
    ],
    quantity: 70,
    price: 1.99,
    sale_price: 0,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Vegetable",
        slug: "vegetable",
      },
    ],
  },
  {
    id: "pbsg20",
    name: "Freshness Guaranteed Mango Spears",
    slug: "freshness-guaranteed-mango-spears",
    description:
      "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-13.png",
      original: "/assets/images/products/p-13-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-13-1.png",
        original: "/assets/images/products/p-13-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-13-2.png",
        original: "/assets/images/products/p-13-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-13-3.png",
        original: "/assets/images/products/p-13-3.png",
      },
    ],
    quantity: 70,
    price: 3.99,
    sale_price: 0,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fresh food",
        slug: "fresh-food",
      },
      {
        id: 2,
        name: "Organic",
        slug: "organic",
      },
      {
        id: 3,
        name: "Fruits",
        slug: "fruits",
      },
    ],
  },
];

export const bestsellerfishdata: Product[] = [
  {
    id: "pbsg8",
    name: "Great Value Tortilla Chips, Cantina Style",
    slug: "great-value-tortilla-chips-cantina-style",
    description:
      "A chip (often just chip, or crisp in British and Irish English) may be a thin slice of potato that has been either deep fried or baked until crunchy. they're commonly served as a snack, side dish, or appetizer. the essential chips are cooked and salted; additional varieties are manufactured using various flavorings and ingredients including herbs, spices, cheeses, other natural flavors, artificial flavors, and additives.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-14.png",
      original: "/assets/images/products/p-14-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-14-1.png",
        original: "/assets/images/products/p-14-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-14-2.png",
        original: "/assets/images/products/p-14-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-14-3.png",
        original: "/assets/images/products/p-14-3.png",
      },
    ],
    quantity: 70,
    price: null,
    sale_price: null,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fast Food",
        slug: "fast-food",
      },
      {
        id: 2,
        name: "Organic Potato",
        slug: "organic_potato",
      },
      {
        id: 3,
        name: "Flavoured",
        slug: "flavoured",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
    product_type: "variable",
    max_price: 15,
    min_price: 5,
    variations: [
      {
        id: 8,
        attribute_id: 3,
        value: "small",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
      {
        id: 9,
        attribute_id: 3,
        value: "medium",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
      {
        id: 10,
        attribute_id: 3,
        value: "large",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
    ],
    variation_options: [
      {
        id: 247,
        title: "small",
        price: 5,
        sale_price: null,
        quantity: "10",
        is_disable: 0,
        sku: "200101",
        options: [
          {
            name: "Available In",
            value: "small",
          },
        ],
      },
      {
        id: 248,
        title: "medium",
        price: 10,
        sale_price: 8,
        quantity: "35",
        is_disable: 0,
        sku: "200102",
        options: [
          {
            name: "Available In",
            value: "medium",
          },
        ],
      },
      {
        id: 249,
        title: "large",
        price: 15,
        sale_price: null,
        quantity: "25",
        is_disable: 0,
        sku: "200103",
        options: [
          {
            name: "Available In",
            value: "large",
          },
        ],
      },
    ],
  },
  {
    id: "pbsg9",
    name: "Frito Lay's Family Fun Mix Snacks",
    slug: "frito-lay's-family-fun-mix-snacks",
    description:
      "A chip (often just chip, or crisp in British and Irish English) may be a thin slice of potato that has been either deep fried or baked until crunchy. they're commonly served as a snack, side dish, or appetizer. the essential chips are cooked and salted; additional varieties are manufactured using various flavorings and ingredients including herbs, spices, cheeses, other natural flavors, artificial flavors, and additives.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-15.png",
      original: "/assets/images/products/p-15-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-15-1.png",
        original: "/assets/images/products/p-15-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-15-2.png",
        original: "/assets/images/products/p-15-2.png",
      },
    ],
    quantity: 70,
    price: 6.98,
    sale_price: 6.2,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fast food",
        slug: "fast-food",
      },
      {
        id: 2,
        name: "Artificial",
        slug: "artificial",
      },
      {
        id: 3,
        name: "Snacks",
        slug: "snacks",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
  },
  {
    id: "pbsg10",
    name: "Lay's Kettle Cooked Mesquite Potato Chips",
    slug: "lay's-kettle-cooked-mesquite-potato-chips",
    description:
      "A chip (often just chip, or crisp in British and Irish English) may be a thin slice of potato that has been either deep fried or baked until crunchy. they're commonly served as a snack, side dish, or appetizer. the essential chips are cooked and salted; additional varieties are manufactured using various flavorings and ingredients including herbs, spices, cheeses, other natural flavors, artificial flavors, and additives.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-16.png",
      original: "/assets/images/products/p-16-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-16-1.png",
        original: "/assets/images/products/p-16-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-16-2.png",
        original: "/assets/images/products/p-16-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-16-3.png",
        original: "/assets/images/products/p-16-3.png",
      },
    ],
    quantity: 70,
    price: null,
    sale_price: null,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fast Food",
        slug: "fast-food",
      },
      {
        id: 2,
        name: "Organic Potato",
        slug: "organic_potato",
      },
      {
        id: 3,
        name: "Flavoured",
        slug: "flavoured",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
    product_type: "variable",
    max_price: 15,
    min_price: 5,
    variations: [
      {
        id: 8,
        attribute_id: 3,
        value: "small",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
      {
        id: 9,
        attribute_id: 3,
        value: "medium",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
      {
        id: 10,
        attribute_id: 3,
        value: "large",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
    ],
    variation_options: [
      {
        id: 247,
        title: "small",
        price: 5,
        sale_price: null,
        quantity: "10",
        is_disable: 0,
        sku: "200101",
        options: [
          {
            name: "Available In",
            value: "small",
          },
        ],
      },
      {
        id: 248,
        title: "medium",
        price: 10,
        sale_price: 8,
        quantity: "35",
        is_disable: 0,
        sku: "200102",
        options: [
          {
            name: "Available In",
            value: "medium",
          },
        ],
      },
      {
        id: 249,
        title: "large",
        price: 15,
        sale_price: null,
        quantity: "25",
        is_disable: 0,
        sku: "200103",
        options: [
          {
            name: "Available In",
            value: "large",
          },
        ],
      },
    ],
  },
  {
    id: "pbsg11",
    name: "Lay's Bar-B-Que Potato Chips",
    slug: "lay's-bar-b-que-potato-chips",
    description:
      "A chip (often just chip, or crisp in British and Irish English) may be a thin slice of potato that has been either deep fried or baked until crunchy. they're commonly served as a snack, side dish, or appetizer. the essential chips are cooked and salted; additional varieties are manufactured using various flavorings and ingredients including herbs, spices, cheeses, other natural flavors, artificial flavors, and additives.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-17.png",
      original: "/assets/images/products/p-17-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-17-1.png",
        original: "/assets/images/products/p-17-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-17-2.png",
        original: "/assets/images/products/p-17-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-17-3.png",
        original: "/assets/images/products/p-17-3.png",
      },
    ],
    quantity: 70,
    price: null,
    sale_price: null,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fast Food",
        slug: "fast-food",
      },
      {
        id: 2,
        name: "Organic Potato",
        slug: "organic_potato",
      },
      {
        id: 3,
        name: "Flavoured",
        slug: "flavoured",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
    product_type: "variable",
    max_price: 15,
    min_price: 5,
    variations: [
      {
        id: 8,
        attribute_id: 3,
        value: "small",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
      {
        id: 9,
        attribute_id: 3,
        value: "medium",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
      {
        id: 10,
        attribute_id: 3,
        value: "large",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
    ],
    variation_options: [
      {
        id: 247,
        title: "small",
        price: 5,
        sale_price: null,
        quantity: "10",
        is_disable: 0,
        sku: "200101",
        options: [
          {
            name: "Available In",
            value: "small",
          },
        ],
      },
      {
        id: 248,
        title: "medium",
        price: 10,
        sale_price: 8,
        quantity: "35",
        is_disable: 0,
        sku: "200102",
        options: [
          {
            name: "Available In",
            value: "medium",
          },
        ],
      },
      {
        id: 249,
        title: "large",
        price: 15,
        sale_price: 12,
        quantity: "25",
        is_disable: 0,
        sku: "200103",
        options: [
          {
            name: "Available In",
            value: "large",
          },
        ],
      },
    ],
  },
  {
    id: "pbsg12",
    name: "Chester's Fries Flamen Hot Corn Potato Snacks",
    slug: "chester's-fries-flamen-hot-corn-potato-snacks",
    description:
      "A chip (often just chip, or crisp in British and Irish English) may be a thin slice of potato that has been either deep fried or baked until crunchy. they're commonly served as a snack, side dish, or appetizer. the essential chips are cooked and salted; additional varieties are manufactured using various flavorings and ingredients including herbs, spices, cheeses, other natural flavors, artificial flavors, and additives.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-18.png",
      original: "/assets/images/products/p-18-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-18-1.png",
        original: "/assets/images/products/p-18-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-18-2.png",
        original: "/assets/images/products/p-18-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-18-3.png",
        original: "/assets/images/products/p-18-3.png",
      },
    ],
    quantity: 70,
    price: null,
    sale_price: null,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fast Food",
        slug: "fast-food",
      },
      {
        id: 2,
        name: "Organic Potato",
        slug: "organic_potato",
      },
      {
        id: 3,
        name: "Flavoured",
        slug: "flavoured",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
    product_type: "variable",
    max_price: 15,
    min_price: 5,
    variations: [
      {
        id: 8,
        attribute_id: 3,
        value: "small",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
      {
        id: 9,
        attribute_id: 3,
        value: "medium",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
      {
        id: 10,
        attribute_id: 3,
        value: "large",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
    ],
    variation_options: [
      {
        id: 247,
        title: "small",
        price: 5,
        sale_price: null,
        quantity: "10",
        is_disable: 0,
        sku: "200101",
        options: [
          {
            name: "Available In",
            value: "small",
          },
        ],
      },
      {
        id: 248,
        title: "medium",
        price: 10,
        sale_price: 8,
        quantity: "35",
        is_disable: 0,
        sku: "200102",
        options: [
          {
            name: "Available In",
            value: "medium",
          },
        ],
      },
      {
        id: 249,
        title: "large",
        price: 15,
        sale_price: 12,
        quantity: "25",
        is_disable: 0,
        sku: "200103",
        options: [
          {
            name: "Available In",
            value: "large",
          },
        ],
      },
    ],
  },
  {
    id: "pbsg13",
    name: "Lay's Kettle Cooked Jalapeno Potato Chips",
    slug: "lays-kettle-cooked-jalapeno-potato-chips",
    description:
      "A chip (often just chip, or crisp in British and Irish English) may be a thin slice of potato that has been either deep fried or baked until crunchy. they're commonly served as a snack, side dish, or appetizer. the essential chips are cooked and salted; additional varieties are manufactured using various flavorings and ingredients including herbs, spices, cheeses, other natural flavors, artificial flavors, and additives.",
    image: {
      id: 1,
      thumbnail: "/assets/images/products/p-19.png",
      original: "/assets/images/products/p-19-m.png",
    },
    gallery: [
      {
        id: 1,
        thumbnail: "/assets/images/products/p-19-1.png",
        original: "/assets/images/products/p-19-1.png",
      },
      {
        id: 2,
        thumbnail: "/assets/images/products/p-19-2.png",
        original: "/assets/images/products/p-19-2.png",
      },
      {
        id: 3,
        thumbnail: "/assets/images/products/p-19-3.png",
        original: "/assets/images/products/p-19-3.png",
      },
    ],
    quantity: 170,
    price: null,
    sale_price: null,
    unit: "1 each",
    tag: [
      {
        id: 1,
        name: "Fast Food",
        slug: "fast-food",
      },
      {
        id: 2,
        name: "Organic Potato",
        slug: "organic_potato",
      },
      {
        id: 3,
        name: "Flavoured",
        slug: "flavoured",
      },
      {
        id: 4,
        name: "Dry Food",
        slug: "dry-food",
      },
    ],
    product_type: "variable",
    max_price: 25,
    min_price: 15,
    variations: [
      {
        id: 8,
        attribute_id: 3,
        value: "small",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
      {
        id: 9,
        attribute_id: 3,
        value: "medium",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
      {
        id: 10,
        attribute_id: 3,
        value: "large",
        attribute: {
          id: 3,
          slug: "available-in",
          name: "Available In",
          values: [
            {
              id: 8,
              attribute_id: 3,
              value: "small",
            },
            {
              id: 9,
              attribute_id: 3,
              value: "medium",
            },
            {
              id: 10,
              attribute_id: 3,
              value: "large",
            },
          ],
        },
      },
    ],
    variation_options: [
      {
        id: 247,
        title: "small",
        price: 15,
        sale_price: null,
        quantity: "100",
        is_disable: 0,
        sku: "200101",
        options: [
          {
            name: "Available In",
            value: "small",
          },
        ],
      },
      {
        id: 248,
        title: "medium",
        price: 20,
        sale_price: 18,
        quantity: "35",
        is_disable: 0,
        sku: "200102",
        options: [
          {
            name: "Available In",
            value: "medium",
          },
        ],
      },
      {
        id: 249,
        title: "large",
        price: 25,
        sale_price: 0,
        quantity: "35",
        is_disable: 0,
        sku: "200103",
        options: [
          {
            name: "Available In",
            value: "large",
          },
        ],
      },
    ],
  },
];

export const fruit_veg_products: Product[] = [
  {
    "id": "pfv1",
    "name": "Calavo Fresh Avocados ",
    "slug": "calavo-avocados-fresh-produce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-8.png",
      "original": "/assets/images/products/p-8-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-8-1.png",
        "original": "/assets/images/products/p-8-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-8-2.png",
        "original": "/assets/images/products/p-8-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-8-3.png",
        "original": "/assets/images/products/p-8-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv2",
    "name": "Fresh Cilantro",
    "slug": "produce-cilantro-not-packed",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-9.png",
      "original": "/assets/images/products/p-9-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-9-1.png",
        "original": "/assets/images/products/p-9-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-9-2.png",
        "original": "/assets/images/products/p-9-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-9-3.png",
        "original": "/assets/images/products/p-9-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv3",
    "name": "Gourmet Garden™ Lightly Dried Cilantro",
    "slug": "gourmet-garden-lightly-dried-cilantro",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-10.png",
      "original": "/assets/images/products/p-10-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-10-1.png",
        "original": "/assets/images/products/p-10-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-10-2.png",
        "original": "/assets/images/products/p-10-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-10-3.png",
        "original": "/assets/images/products/p-10-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.99,
    "sale_price": 2.64,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  },
  {
    "id": "pfv4",
    "name": "Organic Green Cabbage",
    "slug": "organic-green-cabbage",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-11.png",
      "original": "/assets/images/products/p-11-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-11-1.png",
        "original": "/assets/images/products/p-11-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-11-2.png",
        "original": "/assets/images/products/p-11-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-11-3.png",
        "original": "/assets/images/products/p-11-3.png"
      }
    ],
    "quantity": 70,
    "price": 1.99,
    "sale_price": 1.50,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Vegetable",
        "slug": "vegetable"
      }
    ]
  },
  {
    "id": "pfv5",
    "name": "Green Giant Peas",
    "slug": "green-giant-sugar-snap-peas",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-12.png",
      "original": "/assets/images/products/p-12-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-12-1.png",
        "original": "/assets/images/products/p-12-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-12-2.png",
        "original": "/assets/images/products/p-12-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-12-3.png",
        "original": "/assets/images/products/p-12-3.png"
      }
    ],
    "quantity": 70,
    "price": 1.99,
    "sale_price": 0,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Vegetable",
        "slug": "vegetable"
      }
    ]
  },
  {
    "id": "pfv6",
    "name": "Freshness Guaranteed Mango Spears",
    "slug": "freshness-guaranteed-mango-spears",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-13.png",
      "original": "/assets/images/products/p-13-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-13-1.png",
        "original": "/assets/images/products/p-13-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-13-2.png",
        "original": "/assets/images/products/p-13-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-13-3.png",
        "original": "/assets/images/products/p-13-3.png"
      }
    ],
    "quantity": 70,
    "price": 3.99,
    "sale_price": 0,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      }
    ]
  },
  {
    "id": "pfv7",
    "name": "Fresh Express Iceberg Garden Salad Blend",
    "slug": "fresh-express-iceberg-garden-salad-blend",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-3.png",
      "original": "/assets/images/products/p-3-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-3-1.png",
        "original": "/assets/images/products/p-3-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-3-2.png",
        "original": "/assets/images/products/p-3-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-3-3.png",
        "original": "/assets/images/products/p-3-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv8",
    "name": "Fresh Green Leaf Lettuce",
    "slug": "fresh-green-leaf-lettuce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-1.png",
      "original": "/assets/images/products/p-1-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-1-1.png",
        "original": "/assets/images/products/p-1-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-1-2.png",
        "original": "/assets/images/products/p-1-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-1-3.png",
        "original": "/assets/images/products/p-1-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.74,
    "sale_price": 2.64,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  },
  {
    "id": "pfv9",
    "name": "Leafy Romaine Mixed Lettuce",
    "slug": "leafy-romaine-mixed-lettuce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-2.png",
      "original": "/assets/images/products/p-2-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-2-1.png",
        "original": "/assets/images/products/p-2-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-2-2.png",
        "original": "/assets/images/products/p-2-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-2-3.png",
        "original": "/assets/images/products/p-2-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.74,
    "sale_price": 2.50,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  },
  {
    "id": "pfv1",
    "name": "Calavo Fresh Avocados ",
    "slug": "calavo-avocados-fresh-produce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-8.png",
      "original": "/assets/images/products/p-8-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-8-1.png",
        "original": "/assets/images/products/p-8-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-8-2.png",
        "original": "/assets/images/products/p-8-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-8-3.png",
        "original": "/assets/images/products/p-8-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv2",
    "name": "Fresh Cilantro",
    "slug": "produce-cilantro-not-packed",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-9.png",
      "original": "/assets/images/products/p-9-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-9-1.png",
        "original": "/assets/images/products/p-9-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-9-2.png",
        "original": "/assets/images/products/p-9-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-9-3.png",
        "original": "/assets/images/products/p-9-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv3",
    "name": "Gourmet Garden™ Lightly Dried Cilantro",
    "slug": "gourmet-garden-lightly-dried-cilantro",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-10.png",
      "original": "/assets/images/products/p-10-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-10-1.png",
        "original": "/assets/images/products/p-10-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-10-2.png",
        "original": "/assets/images/products/p-10-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-10-3.png",
        "original": "/assets/images/products/p-10-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.99,
    "sale_price": 2.64,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  },
  {
    "id": "pfv4",
    "name": "Organic Green Cabbage",
    "slug": "organic-green-cabbage",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-11.png",
      "original": "/assets/images/products/p-11-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-11-1.png",
        "original": "/assets/images/products/p-11-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-11-2.png",
        "original": "/assets/images/products/p-11-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-11-3.png",
        "original": "/assets/images/products/p-11-3.png"
      }
    ],
    "quantity": 70,
    "price": 1.99,
    "sale_price": 1.50,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Vegetable",
        "slug": "vegetable"
      }
    ]
  },
  {
    "id": "pfv5",
    "name": "Green Giant Peas",
    "slug": "green-giant-sugar-snap-peas",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-12.png",
      "original": "/assets/images/products/p-12-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-12-1.png",
        "original": "/assets/images/products/p-12-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-12-2.png",
        "original": "/assets/images/products/p-12-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-12-3.png",
        "original": "/assets/images/products/p-12-3.png"
      }
    ],
    "quantity": 70,
    "price": 1.99,
    "sale_price": 0,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Vegetable",
        "slug": "vegetable"
      }
    ]
  },
  {
    "id": "pfv6",
    "name": "Freshness Guaranteed Mango Spears",
    "slug": "freshness-guaranteed-mango-spears",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-13.png",
      "original": "/assets/images/products/p-13-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-13-1.png",
        "original": "/assets/images/products/p-13-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-13-2.png",
        "original": "/assets/images/products/p-13-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-13-3.png",
        "original": "/assets/images/products/p-13-3.png"
      }
    ],
    "quantity": 70,
    "price": 3.99,
    "sale_price": 0,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      }
    ]
  },
  {
    "id": "pfv7",
    "name": "Fresh Express Iceberg Garden Salad Blend",
    "slug": "fresh-express-iceberg-garden-salad-blend",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-3.png",
      "original": "/assets/images/products/p-3-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-3-1.png",
        "original": "/assets/images/products/p-3-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-3-2.png",
        "original": "/assets/images/products/p-3-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-3-3.png",
        "original": "/assets/images/products/p-3-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv8",
    "name": "Fresh Green Leaf Lettuce",
    "slug": "fresh-green-leaf-lettuce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-1.png",
      "original": "/assets/images/products/p-1-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-1-1.png",
        "original": "/assets/images/products/p-1-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-1-2.png",
        "original": "/assets/images/products/p-1-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-1-3.png",
        "original": "/assets/images/products/p-1-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.74,
    "sale_price": 2.64,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  },
  {
    "id": "pfv9",
    "name": "Leafy Romaine Mixed Lettuce",
    "slug": "leafy-romaine-mixed-lettuce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-2.png",
      "original": "/assets/images/products/p-2-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-2-1.png",
        "original": "/assets/images/products/p-2-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-2-2.png",
        "original": "/assets/images/products/p-2-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-2-3.png",
        "original": "/assets/images/products/p-2-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.74,
    "sale_price": 2.50,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  },
  {
    "id": "pfv1",
    "name": "Calavo Fresh Avocados ",
    "slug": "calavo-avocados-fresh-produce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-8.png",
      "original": "/assets/images/products/p-8-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-8-1.png",
        "original": "/assets/images/products/p-8-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-8-2.png",
        "original": "/assets/images/products/p-8-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-8-3.png",
        "original": "/assets/images/products/p-8-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv2",
    "name": "Fresh Cilantro",
    "slug": "produce-cilantro-not-packed",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-9.png",
      "original": "/assets/images/products/p-9-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-9-1.png",
        "original": "/assets/images/products/p-9-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-9-2.png",
        "original": "/assets/images/products/p-9-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-9-3.png",
        "original": "/assets/images/products/p-9-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv3",
    "name": "Gourmet Garden™ Lightly Dried Cilantro",
    "slug": "gourmet-garden-lightly-dried-cilantro",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-10.png",
      "original": "/assets/images/products/p-10-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-10-1.png",
        "original": "/assets/images/products/p-10-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-10-2.png",
        "original": "/assets/images/products/p-10-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-10-3.png",
        "original": "/assets/images/products/p-10-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.99,
    "sale_price": 2.64,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  },
  {
    "id": "pfv4",
    "name": "Organic Green Cabbage",
    "slug": "organic-green-cabbage",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-11.png",
      "original": "/assets/images/products/p-11-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-11-1.png",
        "original": "/assets/images/products/p-11-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-11-2.png",
        "original": "/assets/images/products/p-11-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-11-3.png",
        "original": "/assets/images/products/p-11-3.png"
      }
    ],
    "quantity": 70,
    "price": 1.99,
    "sale_price": 1.50,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Vegetable",
        "slug": "vegetable"
      }
    ]
  },
  {
    "id": "pfv5",
    "name": "Green Giant Peas",
    "slug": "green-giant-sugar-snap-peas",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-12.png",
      "original": "/assets/images/products/p-12-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-12-1.png",
        "original": "/assets/images/products/p-12-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-12-2.png",
        "original": "/assets/images/products/p-12-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-12-3.png",
        "original": "/assets/images/products/p-12-3.png"
      }
    ],
    "quantity": 70,
    "price": 1.99,
    "sale_price": 0,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Vegetable",
        "slug": "vegetable"
      }
    ]
  },
  {
    "id": "pfv6",
    "name": "Freshness Guaranteed Mango Spears",
    "slug": "freshness-guaranteed-mango-spears",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-13.png",
      "original": "/assets/images/products/p-13-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-13-1.png",
        "original": "/assets/images/products/p-13-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-13-2.png",
        "original": "/assets/images/products/p-13-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-13-3.png",
        "original": "/assets/images/products/p-13-3.png"
      }
    ],
    "quantity": 70,
    "price": 3.99,
    "sale_price": 0,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      }
    ]
  },
  {
    "id": "pfv7",
    "name": "Fresh Express Iceberg Garden Salad Blend",
    "slug": "fresh-express-iceberg-garden-salad-blend",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-3.png",
      "original": "/assets/images/products/p-3-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-3-1.png",
        "original": "/assets/images/products/p-3-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-3-2.png",
        "original": "/assets/images/products/p-3-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-3-3.png",
        "original": "/assets/images/products/p-3-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv8",
    "name": "Fresh Green Leaf Lettuce",
    "slug": "fresh-green-leaf-lettuce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-1.png",
      "original": "/assets/images/products/p-1-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-1-1.png",
        "original": "/assets/images/products/p-1-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-1-2.png",
        "original": "/assets/images/products/p-1-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-1-3.png",
        "original": "/assets/images/products/p-1-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.74,
    "sale_price": 2.64,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  },
  {
    "id": "pfv9",
    "name": "Leafy Romaine Mixed Lettuce",
    "slug": "leafy-romaine-mixed-lettuce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-2.png",
      "original": "/assets/images/products/p-2-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-2-1.png",
        "original": "/assets/images/products/p-2-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-2-2.png",
        "original": "/assets/images/products/p-2-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-2-3.png",
        "original": "/assets/images/products/p-2-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.74,
    "sale_price": 2.50,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  },
  {
    "id": "pfv1",
    "name": "Calavo Fresh Avocados ",
    "slug": "calavo-avocados-fresh-produce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-8.png",
      "original": "/assets/images/products/p-8-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-8-1.png",
        "original": "/assets/images/products/p-8-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-8-2.png",
        "original": "/assets/images/products/p-8-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-8-3.png",
        "original": "/assets/images/products/p-8-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv2",
    "name": "Fresh Cilantro",
    "slug": "produce-cilantro-not-packed",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-9.png",
      "original": "/assets/images/products/p-9-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-9-1.png",
        "original": "/assets/images/products/p-9-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-9-2.png",
        "original": "/assets/images/products/p-9-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-9-3.png",
        "original": "/assets/images/products/p-9-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv3",
    "name": "Gourmet Garden™ Lightly Dried Cilantro",
    "slug": "gourmet-garden-lightly-dried-cilantro",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-10.png",
      "original": "/assets/images/products/p-10-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-10-1.png",
        "original": "/assets/images/products/p-10-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-10-2.png",
        "original": "/assets/images/products/p-10-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-10-3.png",
        "original": "/assets/images/products/p-10-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.99,
    "sale_price": 2.64,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  },
  {
    "id": "pfv4",
    "name": "Organic Green Cabbage",
    "slug": "organic-green-cabbage",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-11.png",
      "original": "/assets/images/products/p-11-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-11-1.png",
        "original": "/assets/images/products/p-11-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-11-2.png",
        "original": "/assets/images/products/p-11-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-11-3.png",
        "original": "/assets/images/products/p-11-3.png"
      }
    ],
    "quantity": 70,
    "price": 1.99,
    "sale_price": 1.50,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Vegetable",
        "slug": "vegetable"
      }
    ]
  },
  {
    "id": "pfv5",
    "name": "Green Giant Peas",
    "slug": "green-giant-sugar-snap-peas",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-12.png",
      "original": "/assets/images/products/p-12-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-12-1.png",
        "original": "/assets/images/products/p-12-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-12-2.png",
        "original": "/assets/images/products/p-12-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-12-3.png",
        "original": "/assets/images/products/p-12-3.png"
      }
    ],
    "quantity": 70,
    "price": 1.99,
    "sale_price": 0,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Vegetable",
        "slug": "vegetable"
      }
    ]
  },
  {
    "id": "pfv6",
    "name": "Freshness Guaranteed Mango Spears",
    "slug": "freshness-guaranteed-mango-spears",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-13.png",
      "original": "/assets/images/products/p-13-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-13-1.png",
        "original": "/assets/images/products/p-13-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-13-2.png",
        "original": "/assets/images/products/p-13-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-13-3.png",
        "original": "/assets/images/products/p-13-3.png"
      }
    ],
    "quantity": 70,
    "price": 3.99,
    "sale_price": 0,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Fruits",
        "slug": "fruits"
      }
    ]
  },
  {
    "id": "pfv7",
    "name": "Fresh Express Iceberg Garden Salad Blend",
    "slug": "fresh-express-iceberg-garden-salad-blend",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-3.png",
      "original": "/assets/images/products/p-3-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-3-1.png",
        "original": "/assets/images/products/p-3-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-3-2.png",
        "original": "/assets/images/products/p-3-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-3-3.png",
        "original": "/assets/images/products/p-3-3.png"
      }
    ],
    "quantity": 70,
    "price": null,
    "sale_price": null,
    "unit": "1 Bag",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ],
    "product_type": "variable",
    "max_price": 40,
    "min_price": 25,
    "variations": [
      {
        "id": 8,
        "attribute_id": 3,
        "value": "12oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 9,
        "attribute_id": 3,
        "value": "24oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      },
      {
        "id": 10,
        "attribute_id": 3,
        "value": "36oz",
        "attribute": {
          "id": 3,
          "slug": "available-in",
          "name": "Available In",
          "values": [
            {
              "id": 8,
              "attribute_id": 3,
              "value": "12oz"
            },
            {
              "id": 9,
              "attribute_id": 3,
              "value": "24oz"
            },
            {
              "id": 10,
              "attribute_id": 3,
              "value": "36oz"
            }
          ]
        }
      }
    ],
    "variation_options": [
      {
        "id": 247,
        "title": "12oz",
        "price": 35,
        "sale_price": null,
        "quantity": "10",
        "is_disable": 0,
        "sku": "200101",
        "options": [
          {
            "name": "Available In",
            "value": "12oz"
          }
        ]
      },
      {
        "id": 248,
        "title": "24oz",
        "price": 35,
        "sale_price": 25,
        "quantity": "35",
        "is_disable": 0,
        "sku": "200102",
        "options": [
          {
            "name": "Available In",
            "value": "24oz"
          }
        ]
      },
      {
        "id": 249,
        "title": "36oz",
        "price": 40,
        "sale_price": null,
        "quantity": "25",
        "is_disable": 0,
        "sku": "200103",
        "options": [
          {
            "name": "Available In",
            "value": "36oz"
          }
        ]
      }
    ]
  },
  {
    "id": "pfv8",
    "name": "Fresh Green Leaf Lettuce",
    "slug": "fresh-green-leaf-lettuce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-1.png",
      "original": "/assets/images/products/p-1-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-1-1.png",
        "original": "/assets/images/products/p-1-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-1-2.png",
        "original": "/assets/images/products/p-1-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-1-3.png",
        "original": "/assets/images/products/p-1-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.74,
    "sale_price": 2.64,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  },
  {
    "id": "pfv9",
    "name": "Leafy Romaine Mixed Lettuce",
    "slug": "leafy-romaine-mixed-lettuce",
    "description": "Vegetables are parts of plants that are consumed by humans or other animals as food. the first meaning remains commonly used and is applied to plants collectively to ask all edible plant matter, including the flowers, fruits, stems, leaves, roots, and seeds. An alternate definition of the term is applied somewhat arbitrarily, often by culinary and cultural tradition. it's going to exclude foods derived from some plants that are fruits, flowers, nuts, and cereal grains, but include savoury fruits like tomatoes and courgettes, flowers like broccoli, and seeds like pulses.",
    "image": {
      "id": 1,
      "thumbnail": "/assets/images/products/p-2.png",
      "original": "/assets/images/products/p-2-m.png"
    },
    "gallery": [
      {
        "id": 1,
        "thumbnail": "/assets/images/products/p-2-1.png",
        "original": "/assets/images/products/p-2-1.png"
      },
      {
        "id": 2,
        "thumbnail": "/assets/images/products/p-2-2.png",
        "original": "/assets/images/products/p-2-2.png"
      },
      {
        "id": 3,
        "thumbnail": "/assets/images/products/p-2-3.png",
        "original": "/assets/images/products/p-2-3.png"
      }
    ],
    "quantity": 70,
    "price": 2.74,
    "sale_price": 2.50,
    "unit": "1 each",
    "tag": [
      {
        "id": 1,
        "name": "Fresh food",
        "slug": "fresh-food"
      },
      {
        "id": 2,
        "name": "Organic",
        "slug": "organic"
      },
      {
        "id": 3,
        "name": "Cilantro",
        "slug": "cilantro"
      },
      {
        "id": 4,
        "name": "Dry Food",
        "slug": "dry-food"
      }
    ]
  }
]

export const tnc = [
  {
    id: '1',
    title: 'Terms & conditions',
    description: ['At the time of signup and thereafter you hereby agree to and therefore signify your acceptance and no-objection to ALL the terms and conditions of use of the website www.finnofarms.in which is wholly owned, operated and managed by Finno AQ Pvt Ltd (hereinafter referred to as Finnofarms.in). As a visitor to the site you are advised to please read the Terms & Conditions carefully before using the services.'],
  },
  {
    id: '2',
    title: 'Order Booking & Financial Terms',
    description: [
      'Finnofarms.in delivers the products on its specified time slots which is between 8:00 am to 2:00 pm. Delivery time can be delayed sometimes due to unavoidable circumstances like traffic congestion, roadblocks or any natural calamities. Final time of placing an order to get delivered the next day is 11 pm.',
      'All food orders will be delivered within 24 hours after placing the order. If there is a delay, we will contact you over your registered email or call. Delivery charge will be Rs. 39/- or 69/- for cart orders between Rs. 500 - 1499. Minimum cart order value is Rs.500/- for home delivery of food items.',
      'Customers are liable to collect ordered products from the doorstep when food orders are delivered. If there are issues in food product quality or freshness during time of delivery, please contact our customer care team within 24 hours and share a video of the food product for return and replacement. We will initiate replacement within 30 hours of receiving the request. If cancelled, GST imposed over the bill value as per Govt. rules. will not be refunded under any circumstances.'
    ],
  },
  {
    id: '3',
    title: 'Current modes of Payments',
    description: [
      'Current modes of payment are Pay on delivery, UPI, Paytm / Google Pay, Credit and debit cards (VISA / Mastercard). We do not accept Cheque or demand draft.',
      'While availing any of the payment method/s offered at Finnofarms.in, Finnofarms.in will not be responsible or assume any liability, whatsoever in respect of any loss or damage arising directly or indirectly to you due to lack of authorization for any transactions, exceeding the preset limit mutually agreed by you and between your Banks, any payment issues arising out of the transaction, decline of transaction for any other reasons.',
      'Finnofarms.in does not store any information pertaining to Credit/Debit card or online banking payments and all payments are made via our payment gateway partners. A Copy of your invoices will be provided at the time of your delivery.'
    ],
  },
  {
    id: '5',
    title: 'Cancellation, Return & Refund Policy',
    description: ['There will be 15 minutes time to cancel any order of food items from customer end before order confirmation is finalised. The amount of the product (excluding GST) will be credited to the wallet and or registered bank account within 4-5 business working days from the date of return initiated. Finnofarms.in also reserves the right to cancel any order without any explanation for doing so, under situations where we are not able to meet the requirement of the order placed or order so placed/cancelled becomes unavailable or does not comply with the Finnofarms.in policy or for any other reason. However we will ensure that any communication of cancellation of an order, so cancelled, is intimated within appropriate time to the concerned person and any applicable refund, will be made in reasonable time. Also for orders where problems arise owing to the mistake of the user, e.g. wrong address or incomplete information or recipient not reachable, no refund will be given. Redelivery charges, if any, will be borne by the user. So we advised you to check all the products at the time of delivery. After delivery we will not entertain any issue related to these products.'],
  },
  {
    id: '7',
    title: 'Terms of Service',
    description: [
      'You may not be able to avail our Services if your delivery location is outside our current scope of Service. We will keep you informed of the same at the time of confirming your order booking.',
      'You understand that delivery periods quoted to you at the time of confirming the order is an approximate estimate and may vary. We will not be responsible for any delay in the delivery of your order.',
      'Your order will be only delivered to the address designated by you at the time of placing the order on the Platform. We reserve the right to cancel the order, in our sole discretion, in the event of any change to the place of delivery and you shall not be entitled to any refund for the same. Delivery in the event of change of the delivery location shall be at our sole discretion.',
      'You shall undertake to provide adequate directions, information and authorisations to accept delivery. In the event of any failure to accept delivery, failure to deliver within the estimated time due to your failure to provide appropriate instructions, or authorizations, then such goods shall be deemed to have been delivered to you and all risk and responsibility in relation to such goods shall pass to you and you shall not be entitled to any refund for the same. Our decision in relation to this shall be final and binding.',
      'You understand that our liability ends once your order has been delivered to you.',
      'We do not offer any refunds against items already purchased from the Platform unless an error that is directly attributable to us has occurred during the purchase of such product or services.',
      'We constantly strive to provide you with accurate information on the Platform. However, in the event of an error, we may, in our sole discretion, contact you with further instructions.'
    ],
  },
  {
    id: '8',
    title: 'General Terms of Use',
    description: [
      "Services of the site would be available to only select geographics in India and Persons who are 'incompetent to contract' within the meaning of the Indian Contract Act, 1872 including minors, un-discharged insolvents etc. are not eligible to use the Platform. Only individuals who are 18 years of age or older may use the Platform and avail Services. If you are under 18 years of age and you wish to download, install, access or use the Platform, your parents or legal guardian must acknowledge and agree to the Terms of Use and Privacy Policy. Should your parents or legal guardian fail to agree or acknowledge the Terms of Use and Meengal policies, you shall immediately discontinue its use. Meengal reserves the right to terminate your account and / or deny access to the platform if it is brought to Meengal's notice that you are under the age of 18 years.",
      "If you choose to use the Platform, it shall be your responsibility to treat your user identification code, password and any other piece of information that we may provide, as part of our security procedures, as confidential and not disclose the same to any person or entity other than us. We shall at times and at our sole discretion reserve the right to disable any user identification code or password if you have failed to comply with any of the provisions of these Terms of Use."
    ],
  },
  {
    id: '9',
    title: 'By using the Platform, You represent and warrant that :',
    description: [
      'All registration information you submit is truthful, lawful, and accurate and that you agree to maintain the accuracy of such information. Your use of the Platform shall be solely for your personal use, and you shall not authorize others to use your account, including your profile or email address. You are solely responsible for all content published or displayed through your account, including any email messages, and your interactions with other users. You shall abide by all applicable local, state, national, and foreign laws, treaties, and regulations, including those related to data privacy, international communications, and the transmission of technical or personal data.',
      'You shall not attempt to gain unauthorized access to portions or features of finnofarms.in, or any other systems or networks connected to finnofarms.in, or to any server, computer, or network, or to any of the services offered on or through finnofarms.in, by hacking, password mining, or any other illegitimate means. You will not submit, post, upload, distribute, or otherwise make available or transmit any content that: (a) is defamatory, abusive, harassing, insulting, threatening, or that could be deemed to be stalking or constitute an invasion of a right of privacy of another person; (b) is bigoted, hateful, or racially or otherwise offensive; (c) is violent, vulgar, obscene, pornographic, or otherwise sexually explicit; (d) is illegal or encourages or advocates illegal activity or the discussion of illegal activities with the intent to commit them.',
      'All necessary licenses, consents, permissions, and rights are owned by you, and there is no need for any payment, permission, or authorization required from any other party or entity to use, distribute, or otherwise exploit in all manners permitted by these Terms of Use and Privacy Policy, all trademarks, copyrights, patents, trade secrets, privacy and publicity rights, and/or other proprietary rights contained in any content that you submit, post, upload, distribute, or otherwise transmit or make available.',
      'You will not use the Platform in any way that is unlawful or harms us or any other person or entity, as determined in our sole discretion. You will not post, submit, upload, distribute, or otherwise transmit or make available any software or other computer files that contain a virus or other harmful component, or otherwise impair or damage the Platform or any connected network, or otherwise interfere with any person or entity\'s use or enjoyment of the Platform. You will not use another person\'s username, password, or other account information, or another person\'s name, likeness, voice, image, or photograph, or impersonate any person or entity, or misrepresent your identity or affiliation with any person or entity.',
      'You will not engage in any form of antisocial, disrupting, or destructive acts, including "flaming," "spamming," "flooding," "trolling," and "griefing," as those terms are commonly understood and used on the Internet. You will not delete or modify any content of the Platform, including but not limited to legal notices, disclaimers, or proprietary notices such as copyright or trademark symbols and logos, that you do not own or have express permission to modify. You will not post or contribute any information or data that may be obscene, indecent, pornographic, vulgar, profane, racist, sexist, discriminatory, offensive, derogatory, harmful, harassing, threatening, embarrassing, malicious, abusive, hateful, menacing, defamatory, untrue, political, or contrary to our interest.',
      'You shall not access the Platform without authority or use the Platform in a manner that damages, interferes with, or disrupts any part of the Platform or the Platform software or any equipment or any network on which the Platform is stored or any equipment of any third party. You release and fully indemnify Finnofarms.in and/or any of its officers and representatives from any cost, damage, liability or other consequence of any of the actions of the Users of the Platform and specifically waive any claims that you may have in this behalf under any applicable laws of India. Notwithstanding its reasonable efforts on that behalf, Finnofarms.in cannot take responsibility or control the information provided by other Users which is made available on the Platform. You may find other User\'s information to be offensive, harmful, inconsistent, inaccurate, or deceptive. Please use caution and practise safe trading when using the Platform.',
    ]
  },
  {
    id: '11',
    title: "Access to the Platform, Privacy and Security",
    description: [
      'Finnofarms.in does not represent that access to the Platform will be uninterrupted, timely, error-free, free of viruses or other harmful components, or that such defects will be corrected. We do not warrant that the Platform will be compatible with all hardware and software which you may use. We shall not be liable for damage to, or viruses or other code that may affect, any equipment (including but not limited to your mobile device), software, data, or other property as a result of your download, installation, access to, or use of the Platform or your obtaining any material from, or as a result of using, the Platform. We shall also not be liable for the actions of third parties.',
      'We do not represent or warrant that the information available on the Platform will be correct, accurate, or otherwise reliable. We reserve the right to suspend or withdraw access to the Platform to you personally, or to all users temporarily or permanently at any time without notice. We may at any time at our sole discretion reinstate suspended users. A suspended user may not register or attempt to register with us or use the Platform in any manner whatsoever until such time that such user is reinstated by us.'
    ],
  },
  {
    id: '12',
    title: "Disclaimer",
    description: [
      'This Website & the brand Finno Farms is owned by Finno AQ Pvt Limited. Finnofarms.in will not be liable for any damages of any kind arising from the use of this Website, or products acquired through this Website, including, but not limited to direct, indirect, incidental, punitive, and consequential damages. Pricing on this Website may be subject to change without notice. Perishable products like fish and horticulture products shown on the website here are indicative. We do our best to give a better result than shown. It may be possible that actual arrangement varies due to availability and other reasons beyond our control. However, we always ensure full or higher value to our customers.',
      'Delivery schedule varies 1-2 days post confirmation of the order, depending on the destination city or town. For the products, which require special procuring, delivery time may vary. Products sold by Finnofarms.in on the website are strictly meant to be consumed in moderation, and Finnofarms will not be held responsible by any means for any mental or physical damage or loss of life or failure of any or all organ/s in the body.'
    ],
  },
  {
    id: '13',
    title: "Limitation of Liability",
    description: [
      'In no event shall Finnofarms.in be liable for any special, incidental, indirect or consequential damages of any kind in connection with this agreement, even if Finnofarms.in has been informed in advance of the possibility of such damages. This Platform originates from Howrah, West Bengal. This Agreement will be governed by the laws of India and shall be subject to the exclusive jurisdiction of Courts in Howrah.'
    ],
  },
  {
    id: '14',
    title: "Our Contact",
    description: [
      'Please send any questions or comments (including all inquiries unrelated to copyright infringement) to finnofarms@gmail.com or contact our customer care support number at +91 8100533280.',
    ],
  },
];


export const privacyPolicy = [
  {
    id: '1',
    title: '',
    description: '<p>This privacy policy sets out how “finnofarms.in” uses and protects any information that you give “finnofarms.in” when you use this website. “finnofarms.in” is committed to ensuring that your privacy is protected. Should we ask you to provide certain information by which you can be identified when using this website, then you can be assured that it will only be used in accordance with this privacy statement. “finnofarms.in” may change this policy from time to time by updating this page. You should check this page from time to time to ensure that you are happy with any changes.</p><p>By using our platform (website, application or services), you have voluntarily agreed to consent & abide with this privacy policy. You have the option to disagree to abide by our privacy policy; if you choose “disagree”, you will not be able to access any portion of our platform or gain access to services provided on this platform.</p>',
  },
  {
    id: '2',
    title: 'Your Information',
    description: '<p>We may collect your personal information such as your name, contact information including email address and phone number, demographic information such as postcode, preferences and interests and other information relevant to customer surveys and/or offers. We need this information for the following reasons:</p><ol><li>Internal record keeping and improving our products and services.</li><li>Periodically sending promotional emails about new products, special offers or other information which we think you may find interesting using the email address which you have provided.</li><li>Contacting you from time to time for market research purposes. We may contact you by email, phone, fax or mail. We may use the information to customise the website according to your interests.</li><li>Without identifying you personally we may use your information to provide updates on our service offerings and promotional schemes through third party advertising partners (‘TPAP’). Our TPAP may use cookies on our website as well as third party websites and social media platforms to understand customer interests to provide updates on our latest service offerings and promotional schemes that are akin to your interests. Our TPAP provides you with complete control over ads experience and you can remove ads shown to you.</li></ol><p>You may choose to restrict the collection or use of your personal information in the following ways: whenever you are asked to fill in a form on the website, look for the box that you can click to indicate that you do not want the information to be used by anybody for direct marketing purposes if you have previously agreed to us using your personal information for direct marketing purposes, you may change your mind at any time by writing to or emailing us at finnofarms@gmail.com.</p><p>We will not sell, distribute or lease your personal information to third parties unless we have your permission or are required by law to do so. We may use your personal information to send you promotional information about third parties which we think you may find interesting if you tell us that you wish this to happen. You may request details of personal information which we hold about you under the Data Protection Act 1998. A small fee will be payable. If you would like a copy of the information held on you please write to us at finnofarms@gmail.com. If you believe that any information we are holding on you is incorrect or incomplete, please write to or email us as soon as possible, at the above address. We will promptly correct any information found to be incorrect.</p><p>You have the option of not disclosing Your Sensitive Personal Data or Information to Us. You can also ask us to remove your data from our database by sending a mail to us at finnofarms@gmail.com. In the event that You choose not to disclose Sensitive Personal Information, you may not be able to access multiple areas of the Platform or avail our e-commerce facility / services provided on the Platform.</p>',
  },
  {
    id: '3',
    title: 'Links',
    description: '<p>Our website may contain links to other websites of interest. However, once you have used these links to leave our site, you should note that we do not have any control over that other website. Therefore, we cannot be responsible for the protection and privacy of any information which you provide whilst visiting such sites and such sites are not governed by this privacy statement. You should exercise caution and look at the privacy statement applicable to the website in question.</p>',
  },
  {
    id: '4',
    title: 'Cookies',
    description: '<p>A cookie is a small file which asks permission to be placed on your computers hard drive. Once you agree, the file is added and the cookie helps analyse web traffic or lets you know when you visit a particular site. Cookies allow web applications to respond to you as an individual. The web application can tailor its operations to your needs, likes and dislikes by gathering and remembering information about your preferences.</p><p>We use traffic log cookies to identify which pages are being used. This helps us analyse data about web page traffic and improve our website in order to tailor it to customer needs. We only use this information for statistical analysis purposes and then the data is removed from the system.</p><p>Overall, cookies help us provide you with a better website, by enabling us to monitor which pages you find useful and which you do not. A cookie in no way gives us access to your computer or any information about you, other than the data you choose to share with us. You can choose to accept or decline cookies. Most web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. This may prevent you from taking full advantage of the website.</p>',
  },
  {
    id: '5',
    title: 'Security',
    description: '<p>We are committed to ensuring that your information is secure. In order to prevent unauthorised access or disclosure, we have put in place suitable physical, electronic and managerial procedures to safeguard and secure the information we collect online.</p>',
  },
  {
    id: '6',
    title: 'Marketing & Promotions',
    description: '<p>FTH may use your information to provide you with better platform user-experience, send information on products and services which may be of interest to you, send via Short Messaging Services (SMS) marketing promotions, and share such personal information to our business partners on a need-to-know basis to render effective services for better customer experience.</p>By using the Platform, you hereby authorise us to contact You via email, phone, or SMS (Short Message Service), other applications (android or apple) linked to phone number on the contact details so provided, to furnish You with information about Our Products, Services, product delivery, marketing promotions, & other allied services offered by FTH on its platform. This authorization is licit for the mentioned purposes irrespective of whether You are registered with the NDNC (National Do Not Call) registry.<p>You may choose to opt out from receiving future marketing and solicitation communications by following the steps via contacting our customer support at +91 8100533280 or sending your mail to: finnofarms@gmail.com, requesting unsubscription.</p>',
  },
  {
    id: '7',
    title: 'Indemnity',
    description: '<p>You agree to indemnify and hold FTH harmless from any actions, claims, demands, suits, damages, losses, penalties, interest and other charges and expenses (including legal fees and other dispute resolution costs) made by any third party due to or arising out of any violation of the terms of this Policy; any acts or deeds, including for any non-compliance or violation, of any applicable law, rules, regulations on Your part; or for violations committed by You.</p>',
  },
  {
    id: '8',
    title: 'Governing Law',
    description: '<p>The invalidity or unenforceability of any part of this Policy shall not prejudice or affect the validity or enforceability of the remainder of this Policy. This Policy has been prepared under the provisions of the Indian Information Technology Act, 2000 (“IT Act”) and its corresponding rules as enshrined under the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (“IT Rules”) to monitor information (including sensitive personal data or information) collected, received, possessed, stored, dealt with, or handled by FTH.</p>',
  },
  {
    id: '9',
    title: 'Grievances',
    description: '<p>Should you have any grievances about the processing of your personal information or the privacy policy, you may contact:</p><ol><li>Bipasha Mazumdar</li><li>Finno AQ Private Limited</li><li>2nd Flr, 25, Guitendal Lane</li><li>Howrah - 711101</li><li>Phone: +91 8100533280</li><li>Email: finnofarms@gmail.com</li></ol>',
  },
];

export const returnPolicy = [
  {
    id: '1',
    title: 'Flexible Return Policy',
    description: '<p>We have a simple return policy which entitles all our customers to return the product at the time of delivery if due to some reason they are not satisfied with the quality or freshness of the product or services from Finnofarms.in.</p><p>We will take the returned product back and issue another set of the same product if available. In case a few products are returned back by the customer during the time of delivery, the price of returned product will be deducted from the invoice in delivery time.</p><p>If the customer is not willing to accept the product again or cancels order completely, a credit into your Bank account for the same amount (excluding GST) will be made which can be used for your future purchases at Finnofarms.in. The amount of the product (excluding GST) if requested to be credited to the bank Account will be credited within 4-5 business working days from the date of return initiated.</p>'
  },
  {
    id: '2',
    title: 'Terms of Return and Refund',
    description: '<p>After delivery we will not entertain any issue related to these products. Company also reserves the right to decide upon the return policy and can withdraw/modify the policy at any given time without any prior notice. Any misuse of the Return Policy will not be entertained and suitable action will be taken thereupon.</p><p>For more refund/replacement queries or support, call at our customer care number - +91 8100533280 or write mail at finnofarms@gmail.com.</p>'
  },
  {
    id: '3',
    title: 'Customer Support and Queries',
    description: '<p>For more refund/replacement queries or support, call at our customer care number +91 8100533280 or write mail at finnofarms@gmail.com.</p>'
  }
]

export const faqData = [
  {
    id: '1',
    title: 'Do I need to create an account first before ordering online?',
    description: "Yes, to place an order, it's necessary to register with your mobile number. However, feel free to browse our website without registering. Creating an account provides advantages like order tracking, access to past orders, and more. Rest assured, your personal information is handled securely, and we prioritize your privacy. Explore the convenience of seamless online shopping with us."
  },
  {
    id: '2',
    title: 'How do I create an account?',
    description: 'Go to the profile icon and register with your mobile number.'
  },
  {
    id: '3',
    title: 'Can I have multiple accounts?',
    description: 'Each contact phone number can only be associated with only one account.'
  },
  {
    id: '4',
    title: 'Do you deliver in my area? How do I check?',
    description: 'You can check it with your pin code.'
  },
  {
    id: '5',
    title: 'What is the minimum cart order value?',
    description: 'Minimum cart order value is Rs.500/- .'
  },
  {
    id: '6',
    title: 'What are the delivery slots?',
    description: 'At Finnofarms.in, we offer convenient delivery slots from 8:00 am to 2:00 pm. While we strive for punctuality, please note that delivery times may be subject to occasional delays caused by factors beyond our control, such as traffic congestion, roadblocks, or unforeseen natural calamities. Your satisfaction is our priority, and we appreciate your understanding as we work to ensure a seamless delivery experience.'
  },
  {
    id: '7',
    title: 'How do I change my shipping address?',
    description: 'After place an order you can’t change your shipping address. Please contact our customer support team for any modification of order.'
  },
  {
    id: '8',
    title: 'Can I add or remove products after placing my order?',
    description: 'Once you have placed your order you will not be able to make modifications on the website. Please contact our customer support team for any modification of order.'
  },
  {
    id: '9',
    title: 'How do I check the current status of my order?',
    description: 'You can check the status of your order in our website. Go to Your Account -> My Orders -> Order details for the particular order '
  },
  {
    id: '10',
    title: 'How do I give feedback or suggestions?',
    description: 'We would love to hear about your experience & your valuable suggestions. You can write to us after delivered your order.'
  },
  {
    id: '11',
    title: 'What are the benefits of buying from Finno Farms?',
    description: 'Delivery of premium quality fresh fish, fruits and vegetables with QR code traceability. Traceability 100% guarantees premium high-quality taste. Buying from us means buying directly from farmers without the presence of any middle agents, long food miles and at substantial market rates.'
  },
  {
    id: '12',
    title: 'What makes Finno Farms different from other suppliers?',
    description: 'Finno Farms delivers premium-quality fresh fish, fruits, and vegetables directly to your doorstep, ensuring excellence in taste and nutrition.'
  },
  {
    id: '13',
    title: 'How can I trust the quality of the products?',
    description: 'Our innovative QR code traceability system guarantees 100% traceability. Scan the code to know the origin and journey of your produce, ensuring premium quality.'
  },
  {
    id: '14',
    title: 'Why should I choose Finno Farms over local markets?',
    description: 'Buying from Finno Farms means direct sourcing from farmers without middle agents, reducing food miles and offering competitive market rates.'
  },
  {
    id: '15',
    title: 'What are the unique benefits of shopping with Finno Farms?',
    description: 'Finno Farms provides a farm-to-table experience, supporting local farmers, ensuring premium quality, and offering transparent traceability. Taste the Finno Farms difference today!'
  },
  {
    id: '16',
    title: 'How is Finno Farms different from other platform?',
    description: 'We provide the convenience of buying online farm fresh fish, fruits and vegetables that is sustainably grown and procured directly from farmers. Our QR traceability enabled delivery right at your doorstep with replacement guarantee ensures that we are true to our commitments.'
  },
  {
    id: '17',
    title: 'Does Finno Farms take bulk orders?',
    description: 'Yes, we can arrange special pricing and deliveries for bulk orders. Please call us on our number +91 8100533280 and mail at finnofarms@gmail.com to get a special pricing quote on bulk orders. We offer a minimum flat 10% discount on bulk purchases.'
  },
  {
    id: '18',
    title: 'Can I place the order over the phone?',
    description: 'Yes!! Simply call our number +91 810053328 and place the order with our executive on the phone. You can also place orders over mail and or over our Whatsapp.'
  },
  {
    id: '19',
    title: 'Is there any extra delivery charges?',
    description: 'Delivery charge will be Rs. 69/- for cart orders between Rs. 500 – 1499.'
  },
  {
    id: '20',
    title: 'Does Finno Farms fish have a foul odour and fishy smell?',
    description: 'No, Finnofarms.in only supplies the best and 100% freshest fish. Foul odor is existent when the fish is of sub-standard quality.'
  },
  {
    id: '21',
    title: 'Are the products delivered by Finno Farms guaranteed for 100% freshness and quality?',
    description: 'Yes, Finnofarms.in products are guaranteed for 100% freshness and superior quality. All our products are purchased directly from the source and utmost precaution is taken to maintain the freshness.'
  },
  {
    id: '22',
    title: 'How do I get my money back in case I return wrong delivered products?',
    description: 'If the payment has been made online then the money will be credited to your account & for Cash on Delivery orders, you won\'t be required to pay for the wrongly delivered item. You will only pay for the items you intend to purchase.'
  },
  {
    id: '23',
    title: 'What will I do in case I am not satisfied with the delivered products?',
    description: 'If you are not satisfied with the delivered products, Our delivery person will ensure on-the-spot verification to confirm your issue.'
  },
  {
    id: '24',
    title: 'How are the fish, vegetables, fruits weighed?',
    description: 'The fish is weighed before cutting, cleaning & descaling. After cutting, cleaning & descaling the actual weight of the fish will be less than the weight shown in the website/app. Weight loss varies from 10-35% in respect to different fishes. In the case of fruits, vegetables weight will be exact or greater than the weight shown. We do not charge any extra money for higher in weight than the weight shown in the website/app'
  },
  {
    id: '25',
    title: 'I am a corporate/business, can I order with finnofarms.in?',
    description: 'Yes, we do bulk supply of products at special prices to institutions like schools, restaurants and corporations. Please contact us at +91 810053328  to know more.'
  },
];

