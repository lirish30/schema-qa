from typing import Dict, Any

def generate_suggested_jsonld(page_type: str, entities: Dict[str, Any]) -> Dict[str, Any]:
    """
    Generates the ideal Schema.org graph based on the page type and visible entities.
    This acts as the deterministic Mapper Subsystem.
    """
    url = entities.get('canonical', '')
    title = entities.get('title', '')
    description = entities.get('meta_description', '')
    images = entities.get('images', [])

    base_graph = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "url": url,
        "name": title,
        "description": description,
    }

    if page_type == "product_detail":
        product = {
            "@type": "Product",
            "name": entities.get('h1') or title,
            "description": description,
            "image": images if images else None,
            "offers": {
                "@type": "Offer",
                "priceCurrency": "USD",
                "price": "0.00",
                "availability": "https://schema.org/InStock",
                "url": url
            }
        }
        return {"@context": "https://schema.org", "@graph": [base_graph, product]}

    elif page_type == "article":
        article = {
            "@type": "Article",
            "headline": entities.get('h1') or title,
            "image": images if images else None,
            "url": url,
            "description": description,
            "author": {"@type": "Organization", "name": "Author Name"},
        }
        return {"@context": "https://schema.org", "@graph": [base_graph, article]}

    elif page_type == "organization":
        org = {
            "@type": "Organization",
            "name": title,
            "url": url,
            "logo": images[0] if images else None
        }
        return {"@context": "https://schema.org", "@graph": [base_graph, org]}

    # Default fallback
    return base_graph
