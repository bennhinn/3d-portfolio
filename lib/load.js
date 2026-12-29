// A .pack holds many small files in one: a length, a table of contents, then the files themselves.
export async function load(address) {
  const answer = await fetch(address);
  if (!answer.ok) throw new Error(`${address}: ${answer.status}`);
  const bytes = await answer.arrayBuffer();
  const size = new DataView(bytes).getUint32(0, true);
  const { files, ...rest } = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 4, size)));
  for (const name in files) {
    const [from, length, type] = files[name];
    rest[name] = new Blob([new Uint8Array(bytes, 4 + size + from, length)], { type });
  }
  return rest;
}
