/**
 * @page HomePage
 * @summary Home page displaying welcome message and system overview
 * @domain core
 * @type landing-page
 * @category public
 */
export const HomePage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Bem-vindo ao DataFlow</h1>
        <p className="text-lg text-gray-600 mb-8">
          Sistema simples e intuitivo para gerenciamento de registros
        </p>
        <div className="space-x-4">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Começar
          </button>
          <button className="px-6 py-3 bg-gray-200 text-gray-900 rounded-md hover:bg-gray-300 transition-colors">
            Saiba mais
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
