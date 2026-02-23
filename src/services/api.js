const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function getPosts() {
    const response = await fetch(`${BASE_URL}/posts`);
    return response.json();
}

export async function getPost(id) {
    const response = await fetch(`${BASE_URL}/posts/${id}`);
    return response.json();
}

export async function createPost(post) {
    const response = await fetch(`${BASE_URL}/posts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(post)
    });
    return response.json();
}