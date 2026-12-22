
const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const {
    GraphQLSchema,
    GraphQLObjectType,
    GraphQLString,
    GraphQLInt,
    GraphQLList,
    GraphQLNonNull
} = require("graphql");

// Step 1: Create Express Application
const app = express();

// Step 2: Create Sample Student Data
let students = [
    {
        id: 1,
        name: "Rahul",
        age: 21,
        course: "B.Tech"
    },
    {
        id: 2,
        name: "Priya",
        age: 22,
        course: "B.Tech"
    },
    {
        id: 3,
        name: "Amit",
        age: 20,
        course: "BCA"
    }
];

// Step 3: Define Student Type
const StudentType = new GraphQLObjectType({
    name: "Student",

    fields: {
        id: { type: GraphQLInt },
        name: { type: GraphQLString },
        age: { type: GraphQLInt },
        course: { type: GraphQLString }
    }
});

// Step 4: Define Query Type
const RootQuery = new GraphQLObjectType({
    name: "RootQueryType",

    fields: {

        // Get All Students
        students: {
            type: new GraphQLList(StudentType),

            resolve() {
                return students;
            }
        },

        // Get Student By ID
        student: {
            type: StudentType,

            args: {
                id: { type: GraphQLInt }
            },

            resolve(parent, args) {
                return students.find(
                    student => student.id === args.id
                );
            }
        }
    }
});

// Step 5: Define Mutation Type
const RootMutation = new GraphQLObjectType({
    name: "RootMutationType",

    fields: {

        // Add New Student
        addStudent: {
            type: StudentType,

            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                age: { type: new GraphQLNonNull(GraphQLInt) },
                course: { type: new GraphQLNonNull(GraphQLString) }
            },

            resolve(parent, args) {

                const student = {
                    id: students.length
                        ? Math.max(...students.map(s => s.id)) + 1
                        : 1,
                    name: args.name,
                    age: args.age,
                    course: args.course
                };

                students.push(student);

                return student;
            }
        },

        // Update Student
        updateStudent: {
            type: StudentType,

            args: {
                id: { type: new GraphQLNonNull(GraphQLInt) },
                name: { type: GraphQLString },
                age: { type: GraphQLInt },
                course: { type: GraphQLString }
            },

            resolve(parent, args) {

                const student = students.find(
                    s => s.id === args.id
                );

                if (!student) {
                    return null;
                }

                if (args.name !== undefined) student.name = args.name;
                if (args.age !== undefined) student.age = args.age;
                if (args.course !== undefined) student.course = args.course;

                return student;
            }
        },

        // Delete Student
        deleteStudent: {
            type: StudentType,

            args: {
                id: { type: new GraphQLNonNull(GraphQLInt) }
            },

            resolve(parent, args) {

                const index = students.findIndex(
                    s => s.id === args.id
                );

                if (index === -1) {
                    return null;
                }

                const deletedStudent = students[index];

                students.splice(index, 1);

                return deletedStudent;
            }
        }
    }
});

// Step 6: Create GraphQL Schema
const schema = new GraphQLSchema({
    query: RootQuery,
    mutation: RootMutation
});

// Step 7: Configure GraphQL Endpoint
app.use(
    "/graphql",
    graphqlHTTP({
        schema: schema,
        graphiql: true
    })
);

// Step 8: Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/graphql`);
});
