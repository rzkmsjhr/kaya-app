<script lang="ts">
    import { isDarkMode } from '$lib/stores/themeStore';
    import { goto } from '$app/navigation'; // Import goto for navigation

    let showRegisterForm = false;

    // Handlers for authentication forms
    function handleShowRegister(event: Event) {
        event.preventDefault();
        showRegisterForm = true;
    }

    function handleShowLogin(event: Event) {
        event.preventDefault();
        showRegisterForm = false;
    }

    // Simulate login: navigate to dashboard on click
    function simulateLogin(event: Event) {
        event.preventDefault();
        // In a real app, you'd handle actual authentication here
        // If successful, navigate to the dashboard page
        goto('/dashboard');
    }
</script>

<svelte:head>
    <title>Kaya - Financial Plan</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
    <link href="https://fonts.googleapis.com/css2?family=Rubik:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
</svelte:head>

<div class="min-h-screen flex items-center justify-center p-4 bg-white dark:bg-gray-800 transition-colors duration-300">
    <div class="max-w-md w-full bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg transition-colors duration-300 dark:border dark:border-gray-700">
        <div class="flex justify-between items-center mb-6">
            <div class="inline-flex items-center space-x-2">
                <img src="/kaya-icon.png" alt="My Dashboard Image" class="w-10 h-auto rounded-lg" />
                <h1 class="text-4xl font-bold text-gray-800 dark:text-gray-200">Kaya</h1>
            </div>
            <label class="toggle-switch">
                <input type="checkbox" bind:checked={$isDarkMode} />
                <span class="slider"></span> <i class="fas fa-sun absolute left-2 top-1/2 -translate-y-1/2 text-yellow-500 text-sm z-10" class:hidden={isDarkMode}></i>
                <i class="fas fa-moon absolute right-2 top-1/2 -translate-y-1/2 text-yellow-300 text-sm z-10" class:hidden={!isDarkMode}></i>
            </label>
        </div>

        <p class="text-gray-600 dark:text-gray-300 text-lg mb-8">Jadi kaya dengan Kaya.</p>

        <div id="auth-form-container">
            {#if !showRegisterForm}
                <form id="login-form" class="space-y-6" on:submit={simulateLogin}>
                    <h2 class="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Login</h2>
                    <div>
                        <label for="login-email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                        <input
                            type="email"
                            id="login-email"
                            name="email"
                            required
                            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label for="login-password" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
                        <input
                            type="password"
                            id="login-password"
                            name="password"
                            required
                            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                    <button
                        type="submit"
                        class="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-400 dark:bg-orange-500 dark:hover:bg-orange-600 transition-colors duration-300"
                    >
                        Login
                    </button>
                    <div class="text-center">
                        <a
                            href="/forgot-password"
                            class="text-sm text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300"
                            >Forgot Password?</a
                        >
                    </div>
                </form>
            {:else}
                <form id="register-form" class="space-y-6">
                    <h2 class="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">Register</h2>
                    <div>
                        <label for="register-first-name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">First Name</label>
                        <input
                            type="text"
                            id="register-first-name"
                            name="firstName"
                            required
                            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label for="register-last-name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Last Name</label>
                        <input
                            type="text"
                            id="register-last-name"
                            name="lastName"
                            required
                            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label for="register-email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                        <input
                            type="email"
                            id="register-email"
                            name="email"
                            required
                            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label for="register-phone" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number (for WhatsApp)</label>
                        <input
                            type="tel"
                            id="register-phone"
                            name="phoneNumber"
                            required
                            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label for="register-password" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
                        <input
                            type="password"
                            id="register-password"
                            name="password"
                            required
                            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                    <div>
                        <label for="register-confirm-password" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm Password</label>
                        <input
                            type="password"
                            id="register-confirm-password"
                            name="confirmPassword"
                            required
                            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
                        />
                    </div>
                    <button
                        type="submit"
                        class="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-400 dark:bg-orange-500 dark:hover:bg-orange-600 transition-colors duration-300"
                    >
                        Register
                    </button>
                </form>
            {/if}

            <div class="mt-6 text-center">
                {#if !showRegisterForm}
                    <p class="text-gray-600 dark:text-gray-300">
                        Don't have an account?
                        <button
                            id="show-register"
                            on:click={handleShowRegister}
                            class="text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 font-medium focus:outline-none"
                        >
                            Register
                        </button>
                    </p>
                {:else}
                    <p class="text-gray-600 dark:text-gray-300">
                        Already have an account?
                        <button
                            id="show-login"
                            on:click={handleShowLogin}
                            class="text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 font-medium focus:outline-none"
                        >
                            Login
                        </button>
                    </p>
                {/if}
            </div>
        </div>
    </div>
</div>

<style>
    /* Toggle Switch Styles */
    .toggle-switch {
        position: relative; /* Crucial: make label relative for absolute children */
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
        /* No flex/justify-content/padding here anymore, as icons are outside */
    }

    .slider:before { /* This is the thumb that slides */
        position: absolute;
        content: '';
        height: 26px;
        width: 26px;
        left: 4px;
        bottom: 4px;
        background-color: white;
        transition: 0.4s;
        border-radius: 50%;
        z-index: 1; /* Thumb is z-index 1 */
    }

    input:checked + .slider {
        background-color: #4caf50; /* Green for checked state */
    }

    input:checked + .slider:before {
        transform: translateX(26px);
    }
</style>