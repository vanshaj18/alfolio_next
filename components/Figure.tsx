interface FigureProps {
  path: string;
  alt?: string;
  title?: string;
  class?: string;
  zoomable?: boolean;
  caption?: string;
}

export default function Figure({ path, alt, title, class: className, zoomable, caption }: FigureProps) {
  const imagePath = path.startsWith('/') ? path : `/assets/img/${path}`;
  
  return (
    <figure>
      <picture>
        <img
          src={imagePath}
          alt={alt || ''}
          title={title}
          className={className}
          data-zoomable={zoomable ? true : undefined}
          loading="lazy"
          decoding="async"
          style={{ maxWidth: '100%', height: 'auto' }}
        />
      </picture>
      {caption && <figcaption className="caption">{caption}</figcaption>}
    </figure>
  );
}
