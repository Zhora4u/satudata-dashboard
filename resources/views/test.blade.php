<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test Tailwind</title>
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>

<body class="bg-gray-100 font-sans">
    <div class="flex items-center justify-center h-screen">
        <div class="bg-white p-8 rounded-xl shadow-lg text-center">
            <h1 class="text-3xl font-bold text-indigo-600 mb-4">🎉 Tailwind Berhasil!</h1>
            <p class="text-gray-700">Ini font <strong>Instrument Sans</strong> dari config.</p>
            <button class="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                Tes Button
            </button>
        </div>
    </div>
</body>

</html>