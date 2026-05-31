"use server";

export async function getListTodos(page: number, limit: number) {
    const url = `https://dummyjson.com/todos?skip=${page}&limit=${limit}`;
    const res = await fetch(url, {
        method: 'GET',
    });
    const data = await res.json(); //Mengubah response menjadi JSON
    return data;
}