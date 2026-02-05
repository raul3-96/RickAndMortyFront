export const Pagination = ({ info, onPageChange }) => {
  const getPageFromUrl = (url) => {
    try {
      return new URL(url).searchParams.get("page");
    } catch (e) {
      return null;
    }
  };

  const getParamsFromUrl = (url) => {
    try {
      return Object.fromEntries(new URL(url).searchParams.entries());
    } catch {
      return {};
    }
  };

  const currentPage = info?.next
    ? Number(getPageFromUrl(info.next)) - 1
    : info?.pages;

  const handleNavigate = (url) => {
    const page = getPageFromUrl(url);
    if (!page) return;

    const params = getParamsFromUrl(url);
    onPageChange({ page: Number(page), ...params });
  };

  if (!info) return null;

  return (
    <div style={{ marginBottom: "0.5rem" }}>
      <div>
        <span>
          Total personajes: {info.count} — Páginas: {info.pages}
        </span>
        <div>
          {info.prev && (
            <button style={{ marginLeft: 8 }} onClick={() => handleNavigate(info.prev)}>
              Anterior
            </button>
          )}
          <span
            style={{
              display: "inline-flex",
              width: 25,
              borderRadius: 12,
              justifyContent: "center",
              background: "grey",
            }}
          >
            {currentPage}
          </span>
          {info.next && (
            <button style={{ marginLeft: 8 }} onClick={() => handleNavigate(info.next)}>
              Siguiente
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
