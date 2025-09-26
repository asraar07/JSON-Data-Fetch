  const API_URL = 'https://jsonplaceholder.typicode.com/users';

        const statusMessage = document.getElementById('status-message');
        const userContainer = document.getElementById('user-container');

        async function fetchUsers() {

            statusMessage.textContent = 'Loading user data...';
            userContainer.innerHTML = ''; 

            try {
           
                const response = await fetch(API_URL);
                
             
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }

                const users = await response.json();

                statusMessage.textContent = '';

        
                if (users.length === 0) {
                    statusMessage.textContent = 'No users found.';
                    return;
                }

             
                users.forEach(user => {
                    const userCard = document.createElement('div');
                    userCard.className = 'card p-6 border border-gray-700 hover:border-indigo-500 transform hover:scale-105 transition-transform duration-300 ease-in-out';
                    
                    userCard.innerHTML = `
                        <h2 class="text-xl font-bold mb-2 text-indigo-300">${user.name}</h2>
                        <p class="text-sm text-gray-400 mb-2">@${user.username}</p>
                        <p class="text-gray-300">Email: <a href="mailto:${user.email}" class="text-blue-400 hover:underline">${user.email}</a></p>
                        <p class="text-gray-300">Website: <a href="http://${user.website}" target="_blank" class="text-blue-400 hover:underline">${user.website}</a></p>
                        <div class="mt-4 text-sm text-gray-500">
                            <h3 class="font-semibold mb-1">Address:</h3>
                            <p>${user.address.street}, ${user.address.suite}</p>
                            <p>${user.address.city}, ${user.address.zipcode}</p>
                        </div>
                    `;
                    userContainer.appendChild(userCard);
                });

            } catch (error) {
              
                console.error('Fetch error:', error);
                statusMessage.textContent = 'Failed to load data. Please check your network connection.';
                userContainer.innerHTML = ''; 
            }
        }


        document.addEventListener('DOMContentLoaded', fetchUsers);