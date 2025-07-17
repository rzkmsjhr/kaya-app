// src/lib/stores/themeStore.ts
import { writable } from 'svelte/store';
import { browser } from '$app/environment'; // Import 'browser' from SvelteKit

// Function to get the initial theme value
function getInitialTheme(): boolean {
    // Only attempt to access window/localStorage if running in the browser
    if (browser) {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme !== null) {
            return savedTheme === 'dark';
        }
        // Fallback to system preference if no saved theme
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false; // Default to light for SSR or non-browser environments
}

// Create the writable store with the initial value
export const isDarkMode = writable<boolean>(getInitialTheme());

// Subscribe to changes in the store to update localStorage and the HTML class
// This subscription should only run in the browser environment.
if (browser) {
    isDarkMode.subscribe((value: boolean) => {
        try {
            // Update localStorage
            localStorage.setItem('theme', value ? 'dark' : 'light');
            console.log('Theme saved to localStorage via store:', value ? 'dark' : 'light');

            // Update the HTML document class
            document.documentElement.classList.remove('light', 'dark');
            document.documentElement.classList.add(value ? 'dark' : 'light');
            console.log('HTML class updated via store:', document.documentElement.className);
        } catch (error) {
            console.error('Error in theme store subscription (localStorage or DOM access):', error);
        }
    });
}