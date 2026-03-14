class BankSystem {
    private balance: number = 100.00; 
    private readonly validUser = "cts";
    private readonly validPass = "123456";

    // Selectors 
    private balanceTxt = document.getElementById("balance-amount") as HTMLElement;
    private amountInput = document.getElementById("transaction-amount") as HTMLInputElement;
    private statusBox = document.getElementById("status-msg") as HTMLDivElement;

    constructor() {
        this.init();
    }

    private init(): void {
        const loginBtn = document.getElementById("login-btn") as HTMLButtonElement;
        const depositBtn = document.getElementById("deposit-btn") as HTMLButtonElement;
        const withdrawBtn = document.getElementById("withdraw-btn") as HTMLButtonElement;
        const logoutBtn = document.getElementById("logout-btn") as HTMLButtonElement;

        loginBtn.onclick = () => this.handleLogin();
        depositBtn.onclick = () => this.processTransaction("DEPOSIT");
        withdrawBtn.onclick = () => this.processTransaction("WITHDRAW");
        logoutBtn.onclick = () => location.reload(); // Simple way to logout
        
        this.updateUI();
    }

    private handleLogin(): void {
        const user = (document.getElementById("username") as HTMLInputElement).value;
        const pass = (document.getElementById("password") as HTMLInputElement).value;
        const errorMsg = document.getElementById("login-error") as HTMLElement;
        if(pass.length < 6){
            alert("Password should have >=8 chars");
            return;
        }
        if (user === this.validUser && pass === this.validPass) {
            (document.getElementById("login-page") as HTMLElement).style.display = "none";
            (document.getElementById("app-interface") as HTMLElement).style.display = "flex";
        } else {
            errorMsg.style.display = "block";
        }
    }

    private processTransaction(type: string): void {
        const amount = parseFloat(this.amountInput.value);

        if (isNaN(amount) || amount <= 0) {
            this.showStatus("Please enter a valid positive number.", "alert-warning");
            return;
        }

        if (type === "WITHDRAW") {
            if (amount > this.balance) {
                this.showStatus("Insufficient funds for this withdrawal.", "alert-danger");
                return;
            }
            this.balance -= amount;
            this.showStatus(`Successfully withdrew $${amount.toFixed(2)}`, "alert-success");
        } else {
            this.balance += amount;
            this.showStatus(`Successfully added $${amount.toFixed(2)}`, "alert-success");
        }

        this.updateUI();
        this.amountInput.value = "";
    }

    private updateUI(): void {
        this.balanceTxt.innerText = `$${this.balance.toFixed(2)}`;
    }

    private showStatus(msg: string, bootstrapClass: string): void {
        this.statusBox.innerText = msg;
        this.statusBox.className = `alert mt-4 ${bootstrapClass}`;
        this.statusBox.style.display = "block";
    }
}

// Run the application
new BankSystem();