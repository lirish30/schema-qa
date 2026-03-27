import extruct
from bs4 import BeautifulSoup
from typing import Dict, Any, List

def extract_structured_data(html: str, url: str) -> List[Dict[str, Any]]:
    """Extract existing JSON-LD or Microdata using extruct."""
    data = extruct.extract(html, base_url=url, syntaxes=['json-ld'])
    return data.get('json-ld', [])

def extract_visible_entities(html: str) -> Dict[str, Any]:
    """Deterministically parse HTML for visible fields to map into suggested schema."""
    soup = BeautifulSoup(html, 'lxml')
    entities = {
        'title': '',
        'h1': '',
        'meta_description': '',
        'images': [],
        'canonical': ''
    }
    
    if soup.title:
        entities['title'] = soup.title.string or ''
        
    h1_tag = soup.find('h1')
    if h1_tag:
        entities['h1'] = h1_tag.get_text(strip=True)
        
    meta_desc = soup.find('meta', attrs={'name': 'description'})
    if meta_desc:
        entities['meta_description'] = meta_desc.get('content', '')
        
    canonical = soup.find('link', rel='canonical')
    if canonical:
        entities['canonical'] = canonical.get('href', '')
        
    # Example heuristic: Find main product image
    og_image = soup.find('meta', property='og:image')
    if og_image:
        entities['images'].append(og_image.get('content'))
        
    return entities
