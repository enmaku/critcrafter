// The editor's addresses. One component serves all of them, so tabs and undo survive moving between them.
export const LIBRARY_PATH = '/edit'
export const editPath = (id) => `${LIBRARY_PATH}/${id}`
export const viewPath = (shareKey) => `/view/${shareKey}`
