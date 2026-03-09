console.log("Welcome to the Basics of Caring for Mental Health");
console.log("Remember, it's okay to ask for help and take care of yourself.");

window.alert("You are not alone. Reach out to someone you trust if you're struggling.");


function initDeliveryOptionsScript() {
    const optionsContainer = document.getElementById('delivery-options-content');

    
    const options = [
        { id: 'standard', label: 'Standard Delivery (2-3 Days)', cost: window.deliveryCost, surcharge: 0, includes: 'Price includes delivery cost.' },
        { id: 'same-day', label: 'Same Day Delivery', cost: window.deliveryCost + window.sameDaySurcharge, surcharge: window.sameDaySurcharge, includes: `Extra KSh ${window.sameDaySurcharge.toFixed(2)} for express service.` }
    ];

    // the UI
    let html = '<h3>Select a Delivery Option:</h3>';
    options.forEach(option => {
        html += `
            <div class="delivery-card">
                <input type="radio" id="${option.id}" name="delivery_speed" value="${option.id}" 
                       data-cost="${option.cost}" ${option.id === 'standard' ? 'checked' : ''}>
                <label for="${option.id}">
                    <strong>${option.label}</strong> 
                    <span style="float: right;">KSh ${option.cost.toFixed(2)}</span>
                    <p class="details">${option.includes}</p>
                </label>
            </div>
        `;
    });
    optionsContainer.innerHTML = html;

    
    document.querySelectorAll('input[name="delivery_speed"]').forEach(input => {
        input.addEventListener('change', (e) => {
            const newCost = parseFloat(e.target.dataset.cost);
            
            window.deliveryCost = newCost; 
            window.updateTotalDue();
            optionsContainer.insertAdjacentHTML('beforeend', '<p style="color: green;">Total cost updated. Proceed to Payment.</p>');
        });
    });


    window.updateTotalDue();
}


initDeliveryOptionsScript();