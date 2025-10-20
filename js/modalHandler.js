export function setupModal(buyButton, element) {

    /**
     * setupModal(buyButton, element)
     * ------------------------------
     * Orchestrates the two-step purchase flow using Bootstrap modals.
     * Step 1 (Form): dynamic rendering, validation, quantity controls, and pricing.
     * Step 2 (Confirm): summary view populated from step 1 state.
     * Reusable: binds to any "buy" trigger and product `element` with price/title/image fields.
     */
    buyButton.addEventListener('click', () => {

        // --- Modal instances (lifecycle control) ---
        const modalFormEle      = document.getElementById('modalForm');
        const modalConfirmEle   = document.getElementById('modalConfirm');
        const modalForm         = bootstrap.Modal.getOrCreateInstance(modalFormEle);
        const modalConfirm      = bootstrap.Modal.getOrCreateInstance(modalConfirmEle);
        
        modalForm.show();
        
        // --- Step 1: render form content (dynamic template) ---
        document.getElementById('modalFormBody')
            .innerHTML = `
                <h5>${element['card-title']}</h5>
                <p class="text-black-50 modal-desc">${element['card-description']}</p>
                <img src="${element['card-url-image'] + element['element-id']}.webp" class="img-fluid d-block mx-auto img-h">
                <form id="orderForm" method="get">
                    <div class="mb-3">
                        <input type="checkbox" class="btn-check" id="prescriptionBtn" autocomplete="off" data-bs-toggle="collapse"
                        data-bs-target="#prescriptionFields" aria-expanded="false" aria-controls="prescriptionFields">
                        <label class="btn btn-outline-primary" for="prescriptionBtn">¿Necesitas graduación?</label>
                        
                        <div id="prescriptionFields" class="collapse">
                            <label for="leftEye" class="form-label mt-3">Ojo izquierdo: </label>
                            <output for="leftEye" id="leftRangeValue" aria-hidden="true"></output>
                            <input type="range" class="form-range" id="leftEye" min="0" max="4" step="0.25" value="0">
                            
                            <label for="rightEye" class="form-label">Ojo derecho: </label>
                            <output for="rightEye" id="rightRangeValue" aria-hidden="true"></output>
                            <input type="range" class="form-range" id="rightEye" min="0" max="4" step="0.25" value="0">
                        </div>
                    </div>
                    <div class="input-group mb-3">
                        <label for="" class="form-label w-100">Cantidad:</label>
                        <button type="button" class="btn btn-outline-secondary" id="decreaseQty">−</button>
                        <input type="number" class="form-control text-center" id="quantity" aria-label="quantity" min="1" max="10" value="1">
                        <button type="button" class="btn btn-outline-secondary" id="increaseQty">+</button>

                        <span class="input-group-text">€</span>
                        <span class="input-group-text" id="totalPrice">${element['card-price']}</span>
                    </div>
                </form>
            `;
        
        // --- Element references (inputs + displays) ---
        const leftRangeInput    = document.getElementById('leftEye');
        const leftRangeOutput   = document.getElementById('leftRangeValue');
        const rightRangeInput   = document.getElementById('rightEye');
        const rightRangeOutput  = document.getElementById('rightRangeValue');
        const prescriptionBtn   = document.getElementById('prescriptionBtn');
        const quantity          = document.getElementById('quantity');
        const totalPrice        = document.getElementById('totalPrice');

        // --- Internal state (computed costs) ---
        let leftPrescriptionCost = 0;
        let rightPrescriptionCost = 0;

        // --- Handlers: toggle prescription (reset values + recalc) ---
        prescriptionBtn.addEventListener('click', () => {
            leftRangeInput.value = 0;
            rightRangeInput.value = 0;
            leftRangeOutput.textContent = 0;
            rightRangeOutput.textContent = 0;
            leftPrescriptionCost = 0;
            rightPrescriptionCost = 0;
            updateTotal();
        });

        // --- Handlers: LEFT-range input (sync output + cost + recalc) ---
        leftRangeInput.addEventListener('input', function () {
            leftRangeOutput.textContent = this.value;
            leftPrescriptionCost = (element['card-price'] * 0.2) * this.value;
            updateTotal();
        });

        // --- Handlers: RIGHT-range input (sync output + cost + recalc) ---
        rightRangeInput.addEventListener('input', function () {
            rightRangeOutput.textContent = this.value;
            rightPrescriptionCost = (element['card-price'] * 0.2) * this.value;
            updateTotal();
        });

        // --- Quantity control ('−' button use native stepDown()) ---
        document.getElementById('decreaseQty').addEventListener('click', () => {
            quantity.stepDown();
            quantity.dispatchEvent(new Event('input'));
        });

        // --- Quantity control ('+' button use native stepUp()) ---
        document.getElementById('increaseQty').addEventListener('click', () => {
            quantity.stepUp();
            quantity.dispatchEvent(new Event('input'));
        });

        // --- Quantity input: recalc on change ---
        quantity.addEventListener('input', () => {
            updateTotal();
        })

        // --- Pricing calculator (pure function over current inputs) ---
        function updateTotal() {
            totalPrice.textContent = (quantity.value
                                    * element['card-price']
                                    + leftPrescriptionCost
                                    + rightPrescriptionCost)
                                    .toFixed([2]);
        }

        // --- Step transition: (validate form) -> (hide step 1) -> (show step 2) ---
        document.getElementById('continueButton').addEventListener('click', () => {
            const form = document.getElementById('orderForm');

            // Block progression until form validity passes
            if (!form.checkValidity())
                return form.reportValidity();

            modalForm.hide();
            modalConfirm.show();
            
            // --- Step 2: confirmation summary (read-only) ---
            document.getElementById('modalConfirmBody')
                .innerHTML = `
                    <h5>${element['card-title']}</h5>
                    <p class="text-black-50 modal-desc">${element['card-description']}</p>
                    <img src="${element['card-url-image'] + element['element-id']}.webp" class="img-fluid d-block mx-auto img-h">
                    <h6 class="fw-light">Montura: ${element['card-price']}€<h6>
                    <h6 class="fw-light">Cristal izquierdo: ${leftPrescriptionCost.toFixed([2])}€<h6>
                    <h6 class="fw-light">Cristal derecho: ${rightPrescriptionCost.toFixed([2])}€<h6>
                    <h6 class="fw-light">Cantidad: ${quantity.value}<h6>
                    <h5>Total: ${totalPrice.textContent}€</h5>
                `;
        });
    });
}
