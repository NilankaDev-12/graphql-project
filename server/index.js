import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import axios from "axios";

async function startServer() {
  const app = express();

  const typeDefs = `
    type User {
      id: ID!
      name: String!
      username: String!
      phone: String!
      email: String!
      website: String!
    }

    type Todo {
      id: ID!
      title: String!
      completed: Boolean!
      user: User!
    }

    type Query {
      getTodos: [Todo!]!
      getAllUsers: [User!]!
      getUser(id: ID!): User
    }
  `;

  const resolvers = {
    Todo: {
      user: async (todo) => {
        return (await axios.get(`https://jsonplaceholder.typicode.com/users/${todo.userId}`)).data;
      }
    },
    Query: {
      getTodos: async () => {
        return (await axios.get("https://jsonplaceholder.typicode.com/todos"))
          .data;
      },
      getAllUsers: async () => {
        return (await axios.get("https://jsonplaceholder.typicode.com/users"))
          .data;
      },
      getUser: async (parent, { id }) => {
        return (
          await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
        ).data;
      }
    },
  };

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.use(cors());
  app.use(bodyParser.json());

  app.use("/graphql", expressMiddleware(server));

  app.listen(8080, () =>
    console.log("🚀 Server running at http://localhost:8080/graphql")
  );
}

startServer();
