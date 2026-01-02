import { initializeApp, getApps, getApp } from "firebase/app";
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    deleteDoc,
    query,
    orderBy,
    onSnapshot,
    Timestamp,
} from "firebase/firestore";
import {
    getStorage,
    ref,
    uploadBytes,
    getDownloadURL,
} from "firebase/storage";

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

// Initialize Storage
const storage = getStorage(app);

// Collection references
const ratingsCollection = collection(db, "ratings");
const productsCollection = collection(db, "products");

// ==================== IMAGE UPLOAD ====================
export async function uploadProductImage(file: File): Promise<string> {
    const timestamp = Date.now();
    const fileName = `products/${timestamp}_${file.name}`;
    const storageRef = ref(storage, fileName);

    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);

    return downloadURL;
}

// ==================== RATING TYPES ====================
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

// ==================== PRODUCT TYPES ====================
export interface Product {
    id: string;
    category: "skincare" | "bodylotion";
    name: string;
    price: string;
    imageUrl: string;
    shopeeUrl: string;
    description: string;
    specs: string;
    rating: number;
    reviewCount: number;
    createdAt: Date;
}

export interface ProductInput {
    category: "skincare" | "bodylotion";
    name: string;
    price: string;
    imageUrl: string;
    shopeeUrl: string;
    description: string;
    specs: string;
    rating: number;
    reviewCount: number;
}

// ==================== RATING FUNCTIONS ====================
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
        isVerified: false,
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

    const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
            const ratings = snapshot.docs.map((docSnap) => {
                const data = docSnap.data();
                return {
                    id: docSnap.id,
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
        },
        (error) => {
            console.error("Firestore ratings subscription error:", error);
            // Return empty array on error
            callback([]);
        }
    );

    return unsubscribe;
}

// Base review count offset (for display purposes)
export const BASE_REVIEW_COUNT = 16172;

// Calculate rating statistics
export function calculateRatingStats(ratings: StoreRating[]) {
    const BASE_TOTAL_STARS = BASE_REVIEW_COUNT * 4.9;

    if (ratings.length === 0) {
        return {
            average: 4.9,
            total: BASE_REVIEW_COUNT,
            distribution: { 5: 13098, 4: 2426, 3: 485, 2: 97, 1: 66 },
        };
    }

    const distribution = { 5: 13098, 4: 2426, 3: 485, 2: 97, 1: 66 };
    let realSum = 0;

    ratings.forEach((rating) => {
        realSum += rating.rating;
        distribution[rating.rating as keyof typeof distribution]++;
    });

    const totalReviews = BASE_REVIEW_COUNT + ratings.length;
    const totalStars = BASE_TOTAL_STARS + realSum;

    return {
        average: totalStars / totalReviews,
        total: totalReviews,
        distribution,
    };
}

// ==================== PRODUCT FUNCTIONS ====================
// Add a new product
export async function addProduct(input: ProductInput): Promise<string> {
    const docRef = await addDoc(productsCollection, {
        ...input,
        createdAt: Timestamp.now(),
    });
    return docRef.id;
}

// Get all products
export async function getProducts(): Promise<Product[]> {
    const q = query(productsCollection, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
            id: docSnap.id,
            category: data.category,
            name: data.name,
            price: data.price,
            imageUrl: data.imageUrl,
            shopeeUrl: data.shopeeUrl,
            description: data.description,
            specs: data.specs,
            rating: data.rating,
            reviewCount: data.reviewCount,
            createdAt: data.createdAt?.toDate() || new Date(),
        } as Product;
    });
}

// Update a product
export async function updateProduct(
    productId: string,
    input: Partial<ProductInput>
): Promise<void> {
    const productRef = doc(db, "products", productId);
    await updateDoc(productRef, input);
}

// Delete a product
export async function deleteProduct(productId: string): Promise<void> {
    const productRef = doc(db, "products", productId);
    await deleteDoc(productRef);
}

// Subscribe to products real-time
export function subscribeToProducts(
    callback: (products: Product[]) => void
): () => void {
    const q = query(productsCollection, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
            const products = snapshot.docs.map((docSnap) => {
                const data = docSnap.data();
                return {
                    id: docSnap.id,
                    category: data.category,
                    name: data.name,
                    price: data.price,
                    imageUrl: data.imageUrl,
                    shopeeUrl: data.shopeeUrl,
                    description: data.description,
                    specs: data.specs,
                    rating: data.rating,
                    reviewCount: data.reviewCount,
                    createdAt: data.createdAt?.toDate() || new Date(),
                } as Product;
            });
            callback(products);
        },
        (error) => {
            console.error("Firestore products subscription error:", error);
            // Return empty array on error
            callback([]);
        }
    );

    return unsubscribe;
}

export { db };

