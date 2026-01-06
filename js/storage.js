class Storage {
    static saveFavorite(city) {
        const favorites = this.getFavorites();
        if (!favorites.includes(city)) {
            favorites.push(city);
            localStorage.setItem("favorites", JSON.stringify(favorites));
        }
    }

    static getFavorites() {
        return JSON.parse(localStorage.getItem("favorites")) || [];
    }

    static cacheData(key, data) {
        const payload = {
            data,
            timestamp: Date.now()
        };
        localStorage.setItem(key, JSON.stringify(payload));
    }

    static getCachedData(key, duration) {
        const cached = JSON.parse(localStorage.getItem(key));
        if (!cached) return null;

        if (Date.now() - cached.timestamp < duration) {
            return cached.data;
        }
        localStorage.removeItem(key);
        return null;
    }
}
