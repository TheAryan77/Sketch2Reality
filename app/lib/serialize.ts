export function serializeShapes(shapes: any[]) {
  return shapes.map(s => ({
    type: s.type,
    text: s.props?.text || '',
    x: s.x,
    y: s.y,
    w: s.props?.w,
    h: s.props?.h
  }))
}