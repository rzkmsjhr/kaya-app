<script lang="ts">
    // This layout applies only to routes under /dashboard
    // All sidebar logic and styling lives here.
    import { isDarkMode } from '$lib/stores/themeStore';
    import { goto } from '$app/navigation';

    let isSidebarOpen = false;

    function handleLogout() {
        console.log('Logging out...');
        goto('/'); // Navigate back to the login page
    }
</script>

<svelte:head>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
    <link href="https://fonts.googleapis.com/css2?family=Rubik:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
</svelte:head>

<div class="flex min-h-screen">

    <button
      class="fixed top-2 left-0 pt-2 pl-2 pr-2 pb-2 rounded-r-md text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 md:hidden z-50 shadow-2xl
             {isSidebarOpen ? 'hidden' : 'block'}"
      on:click={() => isSidebarOpen = true}
      aria-label="Open sidebar"
    >
      <i class="fas fa-chevron-right text-base"></i>
    </button>

    {#if isSidebarOpen}
        <div
            class="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            on:click={() => isSidebarOpen = false}
        ></div>
    {/if}

    <aside
        class="fixed inset-y-0 left-0 w-64 bg-gray-100 dark:bg-gray-900 p-6 flex flex-col justify-between z-40
               transform transition-transform duration-300 ease-in-out
               md:relative md:translate-x-0 md:flex-shrink-0
               {isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}"
    >
        <div>
            <div class="flex justify-between items-center mb-8">
                <div class="inline-flex items-center space-x-2">
                    <img src="/kaya-icon.png" alt="My Dashboard Image" class="w-10 h-auto rounded-lg" />
                    <h2 class="text-3xl font-bold text-gray-800 dark:text-gray-200">Kaya</h2>
                </div>
                <button
                    class="px-2 py-1 rounded-md text-gray-800 dark:text-gray-200 bg-gray-200 dark:bg-gray-800 md:hidden"
                    on:click={() => isSidebarOpen = false}
                    aria-label="Close sidebar"
                >
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            <nav class="space-y-4">
                <a href="/dashboard" class="block text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 font-medium text-lg transition-colors duration-200">
                    <i class="fas fa-chart-line mr-3"></i> Dashboard
                </a>
                <a href="/dashboard/profile" class="block text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 font-medium text-lg transition-colors duration-200">
                    <i class="fas fa-user-circle mr-3"></i> Profile
                </a>
                <a href="/dashboard/charts" class="block text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 font-medium text-lg transition-colors duration-200">
                    <i class="fas fa-bullseye mr-3"></i> Goals
                </a>
                <a href="/dashboard/charts" class="block text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 font-medium text-lg transition-colors duration-200">
                    <i class="fas fa-chart-pie mr-3"></i> Charts
                </a>
            </nav>
        </div>

        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <span class="text-gray-700 dark:text-gray-300 font-medium">Dark Mode</span>
                <label class="toggle-switch">
                    <input type="checkbox" bind:checked={$isDarkMode} />
                    <span class="slider">
                        <i class="fas fa-sun absolute left-1 top-1/2 -translate-y-1/2 text-yellow-400 text-sm" class:hidden={isDarkMode}></i>
                        <i class="fas fa-moon absolute right-1 top-1/2 -translate-y-1/2 text-yellow-200 text-sm" class:hidden={!isDarkMode}></i>
                    </span>
                </label>
            </div>
            <button
                class="w-full py-2 px-4 rounded-md text-lg font-medium text-white bg-red-500 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 transition-colors duration-300"
                on:click={handleLogout}
            >
                <i class="fas fa-sign-out-alt mr-2"></i> Logout
            </button>
        </div>
    </aside>

    <main class="flex-1 p-4 sm:p-4 md:pt-8 md:pb-8 md:pr-8 md:pl-4">
        <slot />
    </main>
</div>

<style>

    /* Custom scrollbar for transaction list */
    .scrollbar-thin {
        scrollbar-width: thin; /* Firefox */
    }

    :root {
        --scrollbar-thumb-light: rgba(156, 163, 175, 0.5); /* Tailwind gray-400 @ 50% opacity */
        --scrollbar-track-light: transparent;
    }

    .dark {
        --scrollbar-thumb-dark: rgba(75, 85, 99, 0.5); /* Tailwind gray-600 @ 50% opacity */
        --scrollbar-track-dark: transparent;
    }

    .scrollbar-thin {
        scrollbar-color: var(--scrollbar-thumb-light) var(--scrollbar-track-light);
    }
    .dark .scrollbar-thin {
        scrollbar-color: var(--scrollbar-thumb-dark) var(--scrollbar-track-dark);
    }

    .scrollbar-thin::-webkit-scrollbar {
        width: 8px;
        height: 8px;
    }

    .scrollbar-thin::-webkit-scrollbar-track {
        background: var(--scrollbar-track-light);
        border-radius: 10px;
    }
    .dark .scrollbar-thin::-webkit-scrollbar-track {
        background: var(--scrollbar-track-dark);
    }

    .scrollbar-thin::-webkit-scrollbar-thumb {
        background-color: var(--scrollbar-thumb-light);
        border-radius: 10px;
    }
    .dark .scrollbar-thin::-webkit-scrollbar-thumb {
        background-color: var(--scrollbar-thumb-dark);
        border-radius: 10px;
    }

    /* Toggle Switch Styles */
    .toggle-switch {
        position: relative;
        display: inline-block;
        width: 60px;
        height: 34px;
    }

    .toggle-switch input {
        opacity: 0;
        width: 0;
        height: 0;
    }

    .slider {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: #ccc;
        transition: 0.4s;
        border-radius: 34px;
        /* Make slider content relative to position absolute children */
        display: flex; /* Use flex to center items potentially */
        align-items: center; /* Vertically center icons */
        justify-content: space-between; /* Horizontally distribute icons */
        padding: 0 4px; /* Add some horizontal padding for icons */
    }

    .slider:before {
        position: absolute;
        content: '';
        height: 26px;
        width: 26px;
        left: 4px;
        bottom: 4px;
        background-color: white;
        transition: 0.4s;
        border-radius: 50%;
        z-index: 1; /* Ensure the thumb is above the icons */
    }

    input:checked + .slider {
        background-color: #4caf50; /* Green for checked state */
    }

    input:checked + .slider:before {
        transform: translateX(26px);
    }

    /* Icon positioning within the slider */
    /* Icons are now inside the slider, moved to absolute positioning for better control */
    .slider i {
        z-index: 0; /* Ensure icons are below the thumb */
    }
</style>