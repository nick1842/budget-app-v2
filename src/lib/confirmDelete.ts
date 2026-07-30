export function confirmDelete(
item:string
){

return window.confirm(
`Are you sure you want to delete this ${item}?`
);

}