// Main Application
class BlogApp {
    constructor() {
        this.articles = window.articles || [];
        this.currentFilter = 'all';
        this.searchQuery = '';
        this.currentArticleId = null;

        this.init();
    }

    init() {
        this.renderArticles();
        this.bindEvents();
        this.loadComments();
    }

    bindEvents() {
        // Search functionality
        const searchInput = document.getElementById('search-input');
        searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.renderArticles();
        });

        // Tag filtering
        const tags = document.querySelectorAll('.tag');
        tags.forEach(tag => {
            tag.addEventListener('click', () => {
                tags.forEach(t => t.classList.remove('active'));
                tag.classList.add('active');
                this.currentFilter = tag.dataset.tag;
                this.renderArticles();
            });
        });

        // Modal close
        const closeModal = document.getElementById('close-modal');
        const modal = document.getElementById('article-modal');

        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Comment form
        const submitComment = document.getElementById('submit-comment');
        submitComment.addEventListener('click', () => this.handleCommentSubmit());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    renderArticles() {
        const grid = document.getElementById('articles-grid');
        let filteredArticles = this.articles;

        // Filter by tag
        if (this.currentFilter !== 'all') {
            filteredArticles = filteredArticles.filter(article => article.tag === this.currentFilter);
        }

        // Filter by search
        if (this.searchQuery) {
            filteredArticles = filteredArticles.filter(article =>
                article.title.toLowerCase().includes(this.searchQuery) ||
                article.excerpt.toLowerCase().includes(this.searchQuery) ||
                article.tagName.toLowerCase().includes(this.searchQuery)
            );
        }

        if (filteredArticles.length === 0) {
            grid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <p>没有找到匹配的文章</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = filteredArticles.map((article, index) => `
            <article class="article-card" style="animation-delay: ${index * 0.1}s" data-id="${article.id}">
                <div class="article-meta">
                    <span class="article-tag">${article.tagName}</span>
                    <span class="article-date">
                        <i class="far fa-calendar"></i>
                        ${this.formatDate(article.date)}
                    </span>
                </div>
                <h2 class="article-title">${article.title}</h2>
                <p class="article-excerpt">${article.excerpt}</p>
                <div class="article-footer">
                    <a href="#" class="read-more" data-id="${article.id}">
                        阅读全文 <i class="fas fa-arrow-right"></i>
                    </a>
                    <div class="article-stats">
                        <span><i class="far fa-eye"></i> ${this.formatNumber(article.views)}</span>
                        <span><i class="far fa-comment"></i> ${this.getCommentCount(article.id)}</span>
                    </div>
                </div>
            </article>
        `).join('');

        // Add click handlers for read more
        document.querySelectorAll('.read-more').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const articleId = parseInt(link.dataset.id);
                this.openArticle(articleId);
            });
        });

        // Add click handlers for cards
        document.querySelectorAll('.article-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.read-more')) {
                    const articleId = parseInt(card.dataset.id);
                    this.openArticle(articleId);
                }
            });
        });
    }

    openArticle(id) {
        const article = this.articles.find(a => a.id === id);
        if (!article) return;

        this.currentArticleId = id;

        // Update modal content
        document.getElementById('modal-title').textContent = article.title;
        document.getElementById('modal-date').innerHTML = `<i class="fas fa-calendar"></i> ${this.formatDate(article.date)}`;
        document.getElementById('modal-tag').innerHTML = `<i class="fas fa-tag"></i> ${article.tagName}`;
        document.getElementById('modal-views').innerHTML = `<i class="fas fa-eye"></i> ${this.formatNumber(article.views)}`;
        document.getElementById('modal-body').innerHTML = article.content;

        // Load comments
        this.renderComments(id);

        // Show modal
        const modal = document.getElementById('article-modal');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Increment view count
        article.views++;
    }

    loadComments() {
        // Load comments from localStorage
        const stored = localStorage.getItem('galaxy-blog-comments');
        this.comments = stored ? JSON.parse(stored) : {};
    }

    saveComments() {
        localStorage.setItem('galaxy-blog-comments', JSON.stringify(this.comments));
    }

    getCommentCount(articleId) {
        if (!this.comments || !this.comments[articleId]) return 0;
        return this.comments[articleId].length;
    }

    renderComments(articleId) {
        const commentsList = document.getElementById('comments-list');
        const articleComments = this.comments[articleId] || [];

        if (articleComments.length === 0) {
            commentsList.innerHTML = '<p style="color: rgba(226, 232, 240, 0.5); text-align: center; padding: 2rem;">暂无评论，快来抢沙发吧！</p>';
            return;
        }

        commentsList.innerHTML = articleComments.map(comment => `
            <div class="comment">
                <div class="comment-header">
                    <span class="comment-author">${this.escapeHtml(comment.name)}</span>
                    <span class="comment-date">${this.formatDate(comment.date)}</span>
                </div>
                <div class="comment-body">${this.escapeHtml(comment.content)}</div>
            </div>
        `).join('');
    }

    handleCommentSubmit() {
        const nameInput = document.getElementById('comment-name');
        const contentInput = document.getElementById('comment-content');

        const name = nameInput.value.trim();
        const content = contentInput.value.trim();

        if (!name || !content) {
            alert('请填写昵称和评论内容！');
            return;
        }

        if (!this.currentArticleId) return;

        // Create comment object
        const comment = {
            id: Date.now(),
            name: name,
            content: content,
            date: new Date().toISOString().split('T')[0]
        };

        // Save comment
        if (!this.comments[this.currentArticleId]) {
            this.comments[this.currentArticleId] = [];
        }
        this.comments[this.currentArticleId].push(comment);
        this.saveComments();

        // Clear form
        nameInput.value = '';
        contentInput.value = '';

        // Re-render comments
        this.renderComments(this.currentArticleId);

        // Update comment count in articles grid
        this.renderArticles();

        // Show success message
        this.showNotification('评论发布成功！');
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(34, 211, 238, 0.2);
            border: 1px solid rgba(34, 211, 238, 0.5);
            color: var(--glow-cyan);
            padding: 1rem 2rem;
            border-radius: 8px;
            backdrop-filter: blur(10px);
            z-index: 2000;
            animation: slideIn 0.3s ease;
            font-family: 'Space Grotesk', sans-serif;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    formatDate(dateStr) {
        const date = new Date(dateStr);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new BlogApp();
});
