import { initializeApp, getApps, getApp } from "firebase/app";
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    query,
    orderBy,
    onSnapshot,
    Timestamp,
} from "firebase/firestore";

// Firebase configuration from environment variables
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase (prevent multiple initializations)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Collection reference
const ratingsCollection = collection(db, "ratings");

// Types
export interface StoreRating {
    id: string;
    name: string;
    location: string;
    rating: number;
    text: string;
    avatar: string;
    createdAt: Date;
    isVerified: boolean;
}

export interface RatingInput {
    name: string;
    location: string;
    rating: number;
    text: string;
}

// Add a new rating
export async function addRating(input: RatingInput): Promise<string> {
    const avatar = input.name.charAt(0).toUpperCase();

    const docRef = await addDoc(ratingsCollection, {
        name: input.name,
        location: input.location,
        rating: input.rating,
        text: input.text,
        avatar: avatar,
        createdAt: Timestamp.now(),
        isVerified: false, // Can be set to true after admin approval
    });

    return docRef.id;
}

// Get all ratings
export async function getRatings(): Promise<StoreRating[]> {
    const q = query(ratingsCollection, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
            id: doc.id,
            name: data.name,
            location: data.location,
            rating: data.rating,
            text: data.text,
            avatar: data.avatar,
            createdAt: data.createdAt?.toDate() || new Date(),
            isVerified: data.isVerified || false,
        } as StoreRating;
    });
}

// Subscribe to real-time updates
export function subscribeToRatings(
    callback: (ratings: StoreRating[]) => void
): () => void {
    const q = query(ratingsCollection, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
        const ratings = snapshot.docs.map((doc) => {
            const data = doc.data();
            return {
                id: doc.id,
                name: data.name,
                location: data.location,
                rating: data.rating,
                text: data.text,
                avatar: data.avatar,
                createdAt: data.createdAt?.toDate() || new Date(),
                isVerified: data.isVerified || false,
            } as StoreRating;
        });
        callback(ratings);
    });

    return unsubscribe;
}

// Base review count offset (for display purposes)
// Real reviews from Firebase will be added on top of this
export const BASE_REVIEW_COUNT = 16172;

// Calculate rating statistics
export function calculateRatingStats(ratings: StoreRating[]) {
    // Base average rating (calculated from assumed 16172 reviews with 4.9 avg)
    const BASE_TOTAL_STARS = BASE_REVIEW_COUNT * 4.9;

    if (ratings.length === 0) {
        return {
            average: 4.9,
            total: BASE_REVIEW_COUNT,
            distribution: { 5: 13098, 4: 2426, 3: 485, 2: 97, 1: 66 },
        };
    }

    // Calculate real ratings distribution
    const distribution = { 5: 13098, 4: 2426, 3: 485, 2: 97, 1: 66 };
    let realSum = 0;

    ratings.forEach((rating) => {
        realSum += rating.rating;
        distribution[rating.rating as keyof typeof distribution]++;
    });

    // Combine base + real
    const totalReviews = BASE_REVIEW_COUNT + ratings.length;
    const totalStars = BASE_TOTAL_STARS + realSum;

    return {
        average: totalStars / totalReviews,
        total: totalReviews,
        distribution,
    };
}

export { db };
