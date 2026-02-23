import { PrismaClient, Prisma } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
    adapter,
});

const Movies: Prisma.MovieCreateInput[] = [
    
];

const TopRated: Prisma.TopRatedCreateInput[] = [
    
];

const TrendingNow: Prisma.TrendingNowCreateInput[] = [
    {
        "title": "Wuthering Heights",
        "genre": "Drama, Romance",
        "image": "https://m.media-amazon.com/images/M/MV5BODQ3NzI5MjU2M15BMl5BanBnXkFtZTcwMjE5NjI2Nw@@._V1_.jpg",
        "cast": "Margot Robbie, Jacob Elordi, Hong Chau, Shazad Latif, Alison Oliver",
        "crew": "Emerald Fennell (Director), Emerald Fennell (Writer)",
        "description": "A passionate and tumultuous love story between Catherine Earnshaw and the brooding Heathcliff on the Yorkshire moors. [citation:1][citation:5]",
        "platform": "Theaters",
        "language": "English",
        "rating": 0
    },
    {
        "title": "Marty Supreme",
        "genre": "Drama, Sport",
        "image": "https://m.media-amazon.com/images/M/MV5BMzI5MDE3ZTAtMjA5Ny00YzI2LTg5MzktYzk3NWZmMTQ5YzU0XkEyXkFqcGc@._V1_.jpg",
        "cast": "Timothée Chalamet, Gwyneth Paltrow, Tyler Okonma, Odessa A'zion, Fran Drescher",
        "crew": "Josh Safdie (Director), Josh Safdie (Writer)",
        "description": "The story of Marty Mauser, an aspiring table tennis champion in 1950s New York, based loosely on the life of Marty Reisman. [citation:2][citation:6]",
        "platform": "Prime Video, Apple TV",
        "language": "English",
        "rating": 0
    },
    {
        "title": "Hamnet",
        "genre": "Drama, History, Romance",
        "image": "https://m.media-amazon.com/images/M/MV5BZjQ0YjE5NTYtZjE5Mi00OWQyLTgyMjQtN2I5ZTc2ODI5ZTUyXkEyXkFqcGc@._V1_.jpg",
        "cast": "Jessie Buckley, Paul Mescal, Emily Watson, Joe Alwyn",
        "crew": "Chloé Zhao (Director), Chloé Zhao (Writer)",
        "description": "The powerful story of love and loss within Shakespeare's family that inspired the creation of his timeless masterpiece, Hamlet. [citation:3][citation:7]",
        "platform": "Apple TV+",
        "language": "English",
        "rating": 78
    },
    {
        "title": "The Housemaid",
        "genre": "Psychological Thriller, Drama",
        "image": "https://m.media-amazon.com/images/M/MV5BNjNhY2I2OWYtMjAzMi00MThjLTllM2MtMzRjYzU5ZjA2MzRkXkEyXkFqcGc@._V1_.jpg",
        "cast": "Sydney Sweeney, Amanda Seyfried, Brandon Sklenar, Michele Morrone",
        "crew": "Paul Feig (Director), Rebecca Sonnenshine (Writer)",
        "description": "A young woman on parole starts working as a housemaid for a wealthy family, only to be pulled into a seductive and dangerous game of secrets and power. [citation:4][citation:8]",
        "platform": "Prime Video",
        "language": "English",
        "rating": 7
    }
];

export async function main() {
    // Seed Movies
    for (const movie of Movies) {
        await prisma.movie.create({ data: movie });
    }

    // Seed TopRated
    for (const top of TopRated) {
        await prisma.topRated.create({ data: top });
    }
    for (const trend of TrendingNow) {
        await prisma.trendingNow.create({ data: trend });
    }
    console.log("Seeding complete!");
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });