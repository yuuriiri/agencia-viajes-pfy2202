import { createServer } from "node:http";
import { createSchema, createYoga } from "graphql-yoga";
import { vuelos, hoteles } from "./graphql-data.js";

const schema = createSchema({
  typeDefs: /* GraphQL */ `
    type Vuelo {
      id: ID!
      destinoId: Int!
      aerolinea: String!
      origen: String!
      fechaSalida: String!
      fechaRegreso: String!
      precio: Int!
      disponible: Boolean!
      asientosDisponibles: Int!
    }

    type Hotel {
      id: ID!
      destinoId: Int!
      nombre: String!
      estrellas: Int!
      precioPorNoche: Int!
      disponibleDesde: String!
      disponibleHasta: String!
      disponible: Boolean!
      habitacionesDisponibles: Int!
    }

    type Query {
      vuelos(destinoId: Int!): [Vuelo!]!
      hoteles(destinoId: Int!): [Hotel!]!
    }
  `,
  resolvers: {
    Query: {
      vuelos: (_, { destinoId }) =>
        vuelos.filter((vuelo) => vuelo.destinoId === destinoId),
      hoteles: (_, { destinoId }) =>
        hoteles.filter((hotel) => hotel.destinoId === destinoId),
    },
  },
});

const yoga = createYoga({ schema });
const server = createServer(yoga);

server.listen(4000, () => {
  console.log("API GraphQL lista en http://localhost:4000/graphql");
});