function StringToHash(value: string): string {
    var hash = 0;
    if (value.length === 0) {
        return hash.toString();
    }
    for (var i = 0; i < value.length; i++) {
        var char = value.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash;
    }
    return hash.toString();
}

export { StringToHash };
