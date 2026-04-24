document.addEventListener('DOMContentLoaded', () => {
    // Set current date
    const dateElement = document.getElementById('current-date');
    const now = new Date();
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    dateElement.textContent = now.toLocaleDateString('en-US', options);

    // Function to update receipt data (can be called by other modules)
    window.updateReceipt = (data) => {
        if (data.token) document.getElementById('token-display').textContent = `#${data.token.toString().padStart(3, '0')}`;
        if (data.name) document.getElementById('patient-name').textContent = data.name;
        if (data.age) document.getElementById('patient-age').textContent = `${data.age} Years`;
        if (data.gender) document.getElementById('patient-gender').textContent = data.gender;
        if (data.doctor) document.getElementById('doctor-name').textContent = data.doctor;
    };

    // Example: Initialize with some dynamic-looking data
    // In a real app, this would come from a database or form
    /*
    updateReceipt({
        token: 156,
        name: 'M. Mohsin',
        age: 32,
        gender: 'Male',
        doctor: 'Dr. Emily Stones'
    });
    */
});
