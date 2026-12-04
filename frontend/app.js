const API_BASE = 'http://127.0.0.1:8000/api';

document.addEventListener('DOMContentLoaded', () => {
    const feedContainer = document.getElementById('feedContainer');
    const postForm = document.getElementById('postForm');

    // Fetch and render feed
    const fetchFeed = async () => {
        try {
            const response = await fetch(`${API_BASE}/items/feed/`);
            const data = await response.json();
            
            feedContainer.innerHTML = ''; // Clear loading state

            if (!Array.isArray(data)) {
                feedContainer.innerHTML = `<div class="alert alert-warning glass-card">Could not load feed. Make sure the Python backend is running on port 8000.</div>`;
                return;
            }

            if (data.length === 0) {
                feedContainer.innerHTML = `<div class="alert alert-info glass-card border-0 text-white">No items found. Be the first to post!</div>`;
                return;
            }

            let delay = 0.1;
            data.forEach(item => {
                const isReq = item.is_request;
                const typeClass = isReq ? 'request' : 'donation';
                const badgeClass = isReq ? 'urgency-badge' : 'donation-badge';
                const titlePrefix = isReq ? '🚨 REQUEST:' : '🎁 DONATION:';
                const actionText = isReq ? 'Accept Request' : 'Accept Donation';

                const cardHtml = `
                    <div class="card glass-card border-0 feed-item ${typeClass} animate-in" style="animation-delay: ${delay}s;">
                        <div class="card-body p-4">
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <h5 class="card-title mb-0 text-white font-weight-bold">${titlePrefix} ${item.title}</h5>
                                <span class="badge ${badgeClass}">Urgency: ${item.urgency_score}/10</span>
                            </div>
                            <p class="card-text text-light opacity-75">${item.description}</p>
                            <hr class="border-secondary opacity-25">
                            <ul class="list-inline text-muted small mb-3">
                                <li class="list-inline-item me-3"><i class="text-white opacity-50">Type:</i> ${item.item_type}</li>
                                <li class="list-inline-item me-3"><i class="text-white opacity-50">Quantity:</i> ${item.quantity}</li>
                                <li class="list-inline-item"><i class="text-white opacity-50">Location:</i> ${item.location}</li>
                            </ul>
                            <button class="btn btn-sm btn-primary px-4 rounded-pill">${actionText}</button>
                        </div>
                    </div>
                `;
                feedContainer.insertAdjacentHTML('beforeend', cardHtml);
                delay += 0.1;
            });
        } catch (error) {
            console.error('Error fetching feed:', error);
            feedContainer.innerHTML = `<div class="alert alert-danger glass-card border-0">Error connecting to backend. Is Django running?</div>`;
        }
    };

    // Handle form submission
    postForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btn = postForm.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerText = 'Submitting...';
        btn.disabled = true;

        const payload = {
            title: document.getElementById('title').value,
            description: document.getElementById('description').value,
            item_type: document.getElementById('item_type').value,
            quantity: document.getElementById('quantity').value,
            location: document.getElementById('location').value,
            is_request: document.getElementById('is_request').checked
        };

        try {
            const response = await fetch(`${API_BASE}/items/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                postForm.reset(); 
                fetchFeed();      
            } else {
                alert('Failed to post item.');
            }
        } catch (error) {
            console.error('Error posting item:', error);
            alert('Error connecting to backend.');
        } finally {
            btn.innerText = originalText;
            btn.disabled = false;
        }
    });

    // Initial fetch
    fetchFeed();
});
