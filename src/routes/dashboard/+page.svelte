<script lang="ts">
    // ... all your dashboard specific script logic (activeTab, dateFilters, transactions, etc.) ...
    import { onMount } from 'svelte';

    let userName: string = 'User';
    let randomGreeting: string = '';
    const greetings = [
        "Have a productive day!",
        "What are you up to today!",
        "Time to achieve your financial goals!",
        "Your money journey starts now!",
        "Stay financially savvy!"
    ];
    onMount(() => {
        randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    });

    let activeTab: 'expenses' | 'earnings' = 'expenses';
    const dateFilters = ['Today', 'Weekly', 'Monthly', 'Yearly'];
    let selectedFilter: string = 'Today';

    interface Transaction {
        id: number;
        type: 'earning' | 'expense';
        title: string;
        amount: number;
        description: string;
        image?: string;
        date: string;
    }

    let transactions: Transaction[] = [
        { id: 1, type: 'earning', title: 'Freelance Project Payment', amount: 750, description: 'Payment for web development project.', date: '2025-07-16' },
        { id: 2, type: 'expense', title: 'Restaurant Dinner', amount: 85, description: 'Dinner with friends at new Italian place.', date: '2025-07-16' },
        { id: 3, type: 'earning', title: 'Monthly Salary', amount: 3200, description: 'Regular paycheck from employer.', date: '2025-07-15' },
        { id: 4, type: 'expense', title: 'Online Course Subscription', amount: 49, description: 'Subscription for SvelteKit Mastery course.', date: '2025-07-14' },
        { id: 5, type: 'expense', title: 'Groceries', amount: 120, description: 'Weekly shopping at hypermarket.', date: '2025-07-13' },
        { id: 6, type: 'earning', title: 'Investment Dividend', amount: 150, description: 'Quarterly dividend from stock portfolio.', date: '2025-07-12' },
        { id: 7, type: 'expense', title: 'Electricity Bill', amount: 75, description: 'Monthly electricity consumption.', date: '2025-07-11' },
        { id: 8, type: 'expense', title: 'Internet Subscription', amount: 50, description: 'Monthly internet bill.', date: '2025-07-10' },
        { id: 9, type: 'earning', title: 'Gift from Parents', amount: 200, description: 'Birthday gift.', date: '2025-07-09' },
        { id: 10, type: 'expense', title: 'New Shoes', amount: 110, description: 'Pair of running shoes.', date: '2025-07-08' },
    ];

    $: sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    let showModal = false;
    let selectedTransaction: Transaction | null = null;

    function openModal(transaction: Transaction) {
        selectedTransaction = transaction;
        showModal = true;
    }

    function closeModal() {
        showModal = false;
        selectedTransaction = null;
    }
</script>

<svelte:head>
    <title>Kaya - Dashboard</title>
</svelte:head>

<div class="relative w-full bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-xl shadow-lg transition-colors duration-300 dark:border dark:border-gray-700 max-w-md md:max-w-3xl lg:max-w-5xl mx-auto">
    <div class="dashboard-container space-y-6">
        <div class="flex flex-col mb-6">
            <div class="flex justify-between items-center w-full">
                <h1 class="text-3xl font-bold text-gray-800 dark:text-gray-200">Hi {userName}!</h1>
            </div>
            <p class="text-orange-500 dark:text-orange-400 text-lg mt-1">"{randomGreeting}"</p>
        </div>

        <div class="flex justify-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1 mb-6">
            <button
                class="flex-1 py-2 px-4 text-center rounded-md text-lg font-medium transition-colors duration-300
                    {activeTab === 'expenses' ? 'bg-orange-500 text-white' : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-300'}"
                on:click={() => activeTab = 'expenses'}
            >
                Expenses
            </button>
            <button
                class="flex-1 py-2 px-4 text-center rounded-md text-lg font-medium transition-colors duration-300
                    {activeTab === 'earnings' ? 'bg-orange-500 text-white' : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-300'}"
                on:click={() => activeTab = 'earnings'}
            >
                Earnings
            </button>
        </div>

        <div class="flex flex-wrap justify-between gap-2 mb-6">
            {#each dateFilters as filter}
                <button
                    class="flex-1 min-w-[70px] py-2 px-3 text-center rounded-md text-sm font-medium transition-colors duration-300
                        {selectedFilter === filter ? 'bg-purple-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}"
                    on:click={() => selectedFilter = filter}
                >
                    {filter}
                </button>
            {/each}
        </div>

        <div class="mb-6">
            <input
                type="text"
                placeholder="Search transactions..."
                class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
            />
        </div>

        <div class="space-y-4 max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-800">
            {#each sortedTransactions as transaction (transaction.id)}
                <div
                    class="p-4 rounded-lg shadow-md dark:shadow-lg transition-colors duration-300 cursor-pointer
                    {transaction.type === 'earning' ? 'border-l-4 border-green-500 bg-white dark:bg-gray-800' : 'border-l-4 border-red-500 bg-white dark:bg-gray-800'}"
                    on:click={() => openModal(transaction)}
                >
                    <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-200">{transaction.title}</h3>
                    <p class="text-xl font-bold {transaction.type === 'earning' ? 'text-green-600' : 'text-red-600'}">
                        {transaction.type === 'earning' ? '+' : '-'}Rp{transaction.amount.toLocaleString('id-ID')}
                    </p>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Date: {new Date(transaction.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
            {/each}

            <div class="text-center text-gray-500 dark:text-gray-400 py-4">
                <p>Loading more transactions...</p>
            </div>
        </div>
    </div>

    <button class="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 md:bottom-10 md:right-10
                   bg-orange-500 hover:bg-orange-600 text-white
                   w-14 h-14 rounded-full shadow-lg flex items-center justify-center
                   text-3xl font-bold z-40 transition-colors duration-300"
            aria-label="Add new transaction"
            on:click={() => console.log('Add new transaction clicked!')}
    >
        +
    </button>
</div>

{#if showModal && selectedTransaction}
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div class="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-xl w-full max-w-sm md:max-w-md space-y-4">
            <h2 class="text-2xl font-bold text-gray-800 dark:text-gray-200">{selectedTransaction.title}</h2>
            <p class="text-3xl font-extrabold {selectedTransaction.type === 'earning' ? 'text-green-600' : 'text-red-600'}">
                {selectedTransaction.type === 'earning' ? '+' : '-'}Rp{selectedTransaction.amount.toLocaleString('id-ID')}
            </p>
            <p class="text-gray-600 dark:text-gray-300 text-base">{selectedTransaction.description}</p>

            {#if selectedTransaction.image}
                <img src={selectedTransaction.image} alt={selectedTransaction.title} class="w-full h-auto rounded-md object-cover" />
            {:else}
                <div class="text-gray-500 dark:text-gray-400 text-center border border-dashed border-gray-300 dark:border-gray-600 p-4 rounded-md">
                    No image uploaded for this transaction.
                </div>
            {/if}

            <p class="text-sm text-gray-500 dark:text-gray-400">Date: {new Date(selectedTransaction.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

            <button
                class="w-full py-2 px-4 rounded-md text-lg font-medium text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-400"
                on:click={closeModal}
            >
                Close
            </button>
        </div>
    </div>
{/if}

<style>
    /* No local styles related to layout or scrollbar should be here anymore */
</style>